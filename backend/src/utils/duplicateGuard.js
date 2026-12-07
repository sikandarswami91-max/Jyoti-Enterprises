'use strict';

const crypto = require('crypto');

const DUPLICATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const inFlightSubmissions = new Set();

const computeSubmissionHash = (prefix, fields) => {
  const normalized = fields
    .map((val) => String(val ?? '').trim().toLowerCase().replace(/\s+/g, ' '))
    .join('|');
  return crypto.createHash('sha256').update(`${prefix}:${normalized}`).digest('hex');
};

const acquireInFlightLock = (hash) => {
  if (inFlightSubmissions.has(hash)) {
    return false;
  }
  inFlightSubmissions.add(hash);
  return true;
};

const releaseInFlightLock = (hash) => {
  inFlightSubmissions.delete(hash);
};

const hasRecentDuplicate = async (Model, submissionHash) => {
  const cutoff = new Date(Date.now() - DUPLICATE_WINDOW_MS);
  const existing = await Model.findOne({
    submissionHash,
    createdAt: { $gte: cutoff },
  })
    .select('_id')
    .lean();

  return Boolean(existing);
};

module.exports = {
  DUPLICATE_WINDOW_MS,
  computeSubmissionHash,
  acquireInFlightLock,
  releaseInFlightLock,
  hasRecentDuplicate,
};

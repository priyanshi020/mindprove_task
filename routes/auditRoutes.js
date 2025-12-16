const express = require('express');
const { logRequest } = require('../services/auditService');
const { getAuditLogs } = require('../controllers/auditController');

const router = express.Router();

router.use(logRequest);

router.get('/', getAuditLogs);

module.exports = router;

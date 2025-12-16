const AuditLog = require('../models/AuditLog');

const logRequest = async (req, res, next) => {
  const logEntry = {
    method: req.method,
    url: req.url,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    body: req.body
  };

  const originalSend = res.send;
  res.send = function (data) {
    logEntry.response = {
      statusCode: res.statusCode,
      data: data,
      duration: Date.now() - logEntry.startTime
    };
    const auditLog = new AuditLog(logEntry);
    auditLog.save().catch(console.error);
    return originalSend.apply(res, arguments);
  };

  const originalJson = res.json;
  res.json = function (data) {
    logEntry.response = {
      statusCode: res.statusCode,
      data: data,
      duration: Date.now() - logEntry.startTime
    };
    const auditLog = new AuditLog(logEntry);
    auditLog.save().catch(console.error);
    return originalJson.apply(res, arguments);
  };

  logEntry.startTime = Date.now();
  next();
};

module.exports = { logRequest };

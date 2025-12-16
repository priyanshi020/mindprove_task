const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  method: { type: String, required: true },
  url: { type: String, required: true },
  ip: { type: String, required: true },
  userAgent: { type: String, required: true },
  body: { type: mongoose.Schema.Types.Mixed },
  response: {
    statusCode: { type: Number },
    data: { type: mongoose.Schema.Types.Mixed },
    duration: { type: Number }
  }
}, { timestamps: true });

module.exports = mongoose.model('AuditLog', auditLogSchema);

const File = require('../models/File');

const saveFileToDB = async (fileData) => {
  try {
    const newFile = new File(fileData);
    return await newFile.save();
  } catch (error) {
    throw new Error('Failed to save file metadata: ' + error.message);
  }
};

module.exports = {
  saveFileToDB
};

const Application = require("../models/Application");

const createApplication = async (req, res) => {
  try {
    const {
      company,
      role,
      type,
      status,
      appliedDate,
      deadline,
      jobUrl,
      description,
      notes
    } = req.body;

    if (!company || !role || !type) {
      return res.status(400).json({
        message: "Company, role and type are required"
      });
    }

    const application = await Application.create({
      user: req.user,
      company,
      role,
      type,
      status,
      appliedDate,
      deadline,
      jobUrl,
      description,
      notes
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      user: req.user
    }).sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateApplication = async (req, res) => {
  try {
    // Only allow these fields to be updated.
    const allowedFields = [
      "company",
      "role",
      "type",
      "status",
      "deadline",
      "jobUrl",
      "description",
      "notes"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No valid fields provided for update"
      });
    }

    const application = await Application.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user
      },
      {
        $set: updates
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    res.json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteApplication = async (req, res) => {
  try {
    const application = await Application.findOneAndDelete({
      _id: req.params.id,
      user: req.user
    });

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    res.json({
      message: "Application deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createApplication,
  getApplications,
  updateApplication,
  deleteApplication
};
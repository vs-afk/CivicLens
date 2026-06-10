const Issue = require("./models/issues");

const getAllIssues = async (req, res) => {
    try {
        const issues = await Issue.findAll();

        res.status(200).json(issues);
    } catch (error) {
        res.status(500).json({
            message: "Failed to get issues"
        });
    }
};

const getIssueById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const issue = await Issue.findByPk(id);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        res.status(200).json(issue);
    } catch (error) {
        res.status(500).json({
            message: "Failed to get issue"
        });
    }
};

const createIssue = async (req, res) => {
    try {
        const { title, description, category, status } = req.body || {};

        if (!title || !description) {
            return res.status(400).json({
                message: "Title and description are required"
            });
        }

        const newIssue = await Issue.create({
            title,
            description,
            category,
            status
        });

        res.status(201).json(newIssue);
    } catch (error) {
        res.status(500).json({
            message: "Failed to create issue"
        });
    }
};

const updateIssue = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const issue = await Issue.findByPk(id);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        const { title, description, category, status } = req.body || {};

        await issue.update({
            title: title || issue.title,
            description: description || issue.description,
            category: category || issue.category,
            status: status || issue.status
        });

        res.status(200).json(issue);
    } catch (error) {
        res.status(500).json({
            message: "Failed to update issue"
        });
    }
};

const deleteIssue = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const issue = await Issue.findByPk(id);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        await issue.destroy();

        res.status(200).json({
            message: "Issue deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete issue"
        });
    }
};

module.exports = {
    getAllIssues,
    getIssueById,
    createIssue,
    updateIssue,
    deleteIssue
};
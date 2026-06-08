let issues = [];

const getAllIssues = (req, res) => {
    res.status(200).json(issues);
};

const getIssueById = (req, res) => {
    const id = Number(req.params.id);

    const issue = issues.find((issue) => issue.id === id);

    if (!issue) {
        return res.status(404).json({
            message: "Issue not found"
        });
    }

    res.status(200).json(issue);
};

const createIssue = (req, res) => {
    const { title, description, category, status } = req.body;

    if (!title || !description) {
        return res.status(400).json({
            message: "Title and description are required"
        });
    }

    const newIssue = {
        id: issues.length + 1,
        title,
        description,
        category,
        status: status || "open",
        createdAt: new Date()
    };

    issues.push(newIssue);

    res.status(201).json(newIssue);
};

const updateIssue = (req, res) => {
    const id = Number(req.params.id);

    const issue = issues.find((issue) => issue.id === id);

    if (!issue) {
        return res.status(404).json({
            message: "Issue not found"
        });
    }

    const { title, description, category, status } = req.body;

    issue.title = title || issue.title;
    issue.description = description || issue.description;
    issue.category = category || issue.category;
    issue.status = status || issue.status;

    res.status(200).json(issue);
};

const deleteIssue = (req, res) => {
    const id = Number(req.params.id);

    const issue = issues.find((issue) => issue.id === id);

    if (!issue) {
        return res.status(404).json({
            message: "Issue not found"
        });
    }

    issues = issues.filter((issue) => issue.id !== id);

    res.status(200).json({
        message: "Issue deleted successfully"
    });
};

module.exports = {
    getAllIssues,
    getIssueById,
    createIssue,
    updateIssue,
    deleteIssue
};
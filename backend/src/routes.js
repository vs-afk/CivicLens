const router = require("express").Router();
const authMiddleware = require("./middlewares/authmiddleware")

const {
    getAllIssues,
    getIssueById,
    createIssue,
    updateIssue,
    deleteIssue
} = require("./controllers");

router.get("/issues", getAllIssues);
router.get("/issues/:id", getIssueById);
router.post("/issues", createIssue);
router.put("/issues/:id", updateIssue);
router.delete("/issues/:id", deleteIssue);

router.get("/issues", (req, res) => {
    console.log(req);
    res.status(200).json({
        message: "this is going well.",
    });
})

router.get("/issues/:id", (req, res) => {
    console.log(req);
    res.status(200).json({
        message: "this is also goin well.",
    })
})

router.post("/issues", (req, res) => {
    console.log(req.body);
    res.status(201).json({
        message: "post/ issues is working.",
    })
})

router.put("/issues/:id", (req, res) => {
    console.log(req.body);
    res.status(200).json({
        message: "put/issues/:id is working"
    })
})

router.delete("/issues/:id", (req, res) => {
    console.log(req);
    res.status(200).json({
        message: "delete/issues/:id is working"
    })
})

module.exports = router;
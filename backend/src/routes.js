const router = require("express").Router();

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
    console.log(req);
    res.status(201).json({
        message: "post/ issues is working.",
    })
})

router.put("/issues/:id", (req, res) => {
    console.log(req);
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
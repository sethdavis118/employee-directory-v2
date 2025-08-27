import express from "express";
const router = express.Router();
export default router;

import employees from "#db/employees";

router.route("/").get((req, res) => {
  res.send(employees);
});

// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /employees/:id.
router.route("/random").get((req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

router.route("/:id").get((req, res) => {
  const { id } = req.params;

  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});

router.route("/").post((req, res) => {
  const obj = req.body;
  if (
    obj === undefined ||
    obj.name === undefined ||
    req.body.name.length === 0
  ) {
    res.status(400).send("Name was provided incorrectly");
  }
  const id = employees.length + 1; // Sort of an index.
  obj.id = id; // QUESTION: This appears that this is assigning and id even to requests that are made that are invalid
  // (which are caught by the if-statement above). Does that matter? I was console.logging the object right here and it was assigning an id every time.
  // I'm not sure it matters though because it should never actually send because it's already been send above inside the if-statement.
  res.status(201).send(obj);
});

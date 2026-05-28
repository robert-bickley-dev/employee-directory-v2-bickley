import { getEmployee, getEmployees, getRandomEmployee } from "#db/employees";

import express from "express";
const router = express.Router();
export default router;

router.get("/", (req, res) => {
  const employees = getEmployees();
  res.send(employees);
});

// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /employees/:id.
router.get("/random", (req, res) => {
  const employee = getRandomEmployee();
  res.send(employee);
});

router.post("/", (req, res) => {
  if (!req.body) {
    res.status(400).send("Request must have a body.");
  }
  const { name } = req.body;
  if (!name) {
    res.status(400).send("New employee must have a name.");
  }
  const newEmployee = addEmployee(name);
  res.status(201).send(newEmployee);
});

router.get("/:id", (req, res) => {
  const { id } = req.params;

  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = getEmployee(+id);

  if (!employee) {
    return res.status(404).send(`Employee #${id} not found.`);
  }

  res.send(employee);
});

import express from "express";
const app = express();
export default app;
app.use(express.json()); // QUESTION: Do I need this line? I added it because I saw it in demos, but I'm not 100% sure what it actually does.

import employees from "#db/employees";
import employeesRouter from "#api/employees";

app.route("/").get((req, res) => {
  res.send("Hello employees!");
});

app.use("/employees", employeesRouter);

app.use((err, req, res, next) => {
  res.status(500).send("There was an error. ");
});

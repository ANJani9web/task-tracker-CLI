import STATUS from "./status.js";
import { getCurrentISTTime } from "../utils/date.js";

class Task {
  constructor(id, description) {
    const now = getCurrentISTTime();

    this.id = id;
    this.description = description;
    this.status = STATUS.TO_DO;
    this.createdAt = now;
    this.updatedAt = now;
  }
}

export default Task;
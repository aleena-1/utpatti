import Task from "../models/Task.js";
import User from "../models/User.js";

const getUserName = async (userId) => {
  if (!userId) return "Unassigned";

  const user = await User.findById(userId);
  return user ? user.name : "Unassigned";
};

export const createTask = async (req, res) => {
  try {
    const { title, description, assignedUser, status, priority, dueDate } = req.body;

    const task = await Task.create({
      title,
      description,
      assignedUser: assignedUser || null,
      status,
      priority,
      dueDate: dueDate || null,
      history: [
        {
          action: "Task Created",
          oldValue: null,
          newValue: title,
          timestamp: new Date(),
        },
      ],
    });

    const populatedTask = await Task.findById(task._id).populate("assignedUser");

    res.status(201).json(populatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTasks = async (req, res) => {
  try {
    const { userId } = req.query; 
    const filter = userId ? { assignedUser: userId } : {};

    const tasks = await Task.find(filter)
      .populate("assignedUser")
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};  

export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate("assignedUser");

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { title, description, assignedUser, status, priority, dueDate } = req.body;

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    const historyEntries = [];

    if (title !== undefined && task.title !== title) {
      historyEntries.push({
        action: "Title Updated",
        oldValue: task.title,
        newValue: title,
        timestamp: new Date(),
      });
    }

    if (status !== undefined && task.status !== status) {
      historyEntries.push({
        action: "Phase Changed",
        oldValue: task.status,
        newValue: status,
        timestamp: new Date(),
      });
    }

    if (priority !== undefined && task.priority !== priority) {
      historyEntries.push({
        action: "Priority Updated",
        oldValue: task.priority,
        newValue: priority,
        timestamp: new Date(),
      });
    }

    const oldAssignedId = task.assignedUser ? task.assignedUser.toString() : "";
    const newAssignedId = assignedUser || "";

    if (oldAssignedId !== newAssignedId) {
      const oldUserName = await getUserName(oldAssignedId);
      const newUserName = await getUserName(newAssignedId);

      historyEntries.push({
        action: "Assigned User Changed",
        oldValue: oldUserName,
        newValue: newUserName,
        timestamp: new Date(),
      });
    }

    task.title = title ?? task.title;
    task.description = description ?? task.description;
    task.assignedUser = assignedUser || null;
    task.status = status ?? task.status;
    task.priority = priority ?? task.priority;
    task.dueDate = dueDate || null;

    task.history.push(...historyEntries);

    await task.save();

    const updatedTask = await Task.findById(task._id).populate("assignedUser");

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    const oldStatus = task.status;

    task.status = status;

    task.history.push({
      action: "Phase Changed",
      oldValue: oldStatus,
      newValue: status,
      timestamp: new Date(),
    });

    await task.save();

    const updatedTask = await Task.findById(task._id).populate("assignedUser");

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTaskHistory = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).select("title history");

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({
      title: task.title,
      history: task.history,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
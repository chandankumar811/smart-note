import api from "./api"

export const addTask = async(data: {
    title: string,
    description: string,
    category: string,
    priority: string,
    status: string,
    dueDate: string
}) => {
    const res = await api.post("/tasks/add-task", data);
    return res.data;
}

export const getAllTasks = async(id : string) => {
    const res = await api.get("/tasks/get-all-task");
    return res.data;
}

export const deleteTaskById = async(id: string) => {
    const res = await api.post("tasks/delete-task", {taskId: id});
    return res.data;
}

export const toggleTaskStatus = async(id: string) => {
    const res = await api.post("/tasks/toggle-status", {taskId: id});
    return res.data;

}
import { IconButton } from "@/components/button";
import { Input } from "@/components/input";
import { Task } from "@/components/task";
import { TaskModal } from "@/components/taskModal";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { Icon } from "react-native-elements";
import { SafeAreaView } from "react-native-safe-area-context";
import Styles from "./styles";

interface task {
    id: number;
    task: string,
    completed: boolean
}

const STORAGE_KEY = "@TodoListApp:tasks";

export default function TodoList() {

    const [newTask, setNewTask] = useState<string | undefined>();
    const [taskList, setTaskList] = useState<task[]>([]);
    const [modalOpen, setModalIsOpen] = useState(false);

    useEffect(() => {
        const loadTasks = async () => {
            try {
                const storedTasks = await AsyncStorage.getItem(STORAGE_KEY);

                if (storedTasks !== null) {
                    setTaskList(JSON.parse(storedTasks));
                }
            } catch (error) {
                alert("Erro ao carregar dados")
            }
        };

        loadTasks();
    }, []);

    useEffect(() => {
        const saveTasks = async () => {
            try {
                await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(taskList))
            } catch (error) {
                alert("Erro ao salvar dados no storage")
            }
        }
        saveTasks();
    }, [taskList])


    const handdleTaskAdd = () => {
        if (!newTask || newTask.trim() === '') {
            return;
        }

        const taskToAdd: task = {
            id: Date.now(),
            task: newTask.trim(),
            completed: false
        }

        setTaskList(prevList => [...prevList, taskToAdd])

        setNewTask(undefined);
        setModalIsOpen(false);
    }

    const toggleTaskCompletion = (id: number) => {
        setTaskList(taskList.map(task =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        ));
    };

    const handdleDeleteTask = (idToDelete: number) => {
        setTaskList(prevList => prevList.filter(task => task.id !== idToDelete))
    }


    return (
        <SafeAreaView style={Styles.device}>
            <View style={Styles.container}>
                <Text style={Styles.title}>Minhas tarefas</Text>

                <FlatList
                    style={Styles.tasksList}
                    data={taskList}   
                    renderItem={({item}) => (<Task id={item.id} onDeleteTask={handdleDeleteTask} onToggleCompletion={() => toggleTaskCompletion(item.id)} completed={item.completed} key={item.id} task={item.task} />)}
                >
                </FlatList>

            </View>
            <View style={Styles.bottomBar}>
                <IconButton name="plus" type="font-awesome" onPress={() => { setModalIsOpen(true) }} />
            </View>
            
            <TaskModal isOpen={modalOpen}>
                <View style={Styles.taskForm}>
                    <Text style={Styles.subtitle}>Descrição da tarefa</Text>
                    <Input placeholder="nova tarefa" value={newTask} onChangeText={setNewTask} />
                    <View style={Styles.taskButtons}>
                        <TouchableOpacity style={Styles.cancelarButton} onPress={() => { setModalIsOpen(false) }}>
                            <Text style={Styles.buttonText}>Cancelar</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={Styles.cadastrarButton} onPress={handdleTaskAdd}>
                            <Icon name="plus" type="font-awesome" color={"white"}></Icon>
                            <Text style={Styles.buttonText}>Criar tarefa</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </TaskModal>
        </SafeAreaView>
    )
}
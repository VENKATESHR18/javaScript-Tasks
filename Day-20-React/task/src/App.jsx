import { useState, useEffect, useRef } from "react";

const App = () => {

    const nameRef = useRef();
    const emailRef = useRef();
    const ageRef = useRef();
    const courseRef = useRef();

    const [students, setStudents] = useState([]);
    const [editId, setEditId] = useState(null);

    useEffect(() => {

        const data = JSON.parse(localStorage.getItem("students")) || [];

        setStudents(data);

    }, []);

    useEffect(() => {

      localStorage.setItem("students", JSON.stringify(students));

    }, [students]);

    const clearInputs = () => {

        nameRef.current.value = "";
        emailRef.current.value = "";
        ageRef.current.value = "";
        courseRef.current.value = "";

        nameRef.current.focus();

    };

    const handleAdd = () => {

        const obj = {
            id: Date.now(),
            name: nameRef.current.value,
            email: emailRef.current.value,
            age: ageRef.current.value,
            course: courseRef.current.value
        };

        setStudents([...students, obj]);

        clearInputs();

    };

    const handleEdit = (id) => {

        const data = students.find((e) => e.id === id);

        nameRef.current.value = data.name;
        emailRef.current.value = data.email;
        ageRef.current.value = data.age;
        courseRef.current.value = data.course;

        setEditId(id);

    };

    const handleUpdate = () => {

        const updated = students.map((e) => {

            if (e.id === editId) {

                return {
                    ...e,
                    name: nameRef.current.value,
                    email: emailRef.current.value,
                    age: ageRef.current.value,
                    course: courseRef.current.value
                };

            }

            return e;

        });

        setStudents(updated);
        setEditId(null);

        clearInputs();

    };

    const handleDelete = (id) => {

        const filtered = students.filter((e) => e.id !== id);

        setStudents(filtered);

    };

    return (
        <div>

            <h1>Student Management System</h1>

            <input type="text" placeholder="Name" ref={nameRef} />

            <input type="email" placeholder="Email" ref={emailRef} />

            <input type="number" placeholder="Age" ref={ageRef} />

            <input type="text" placeholder="Course" ref={courseRef} />

            {editId === null ? (

                <button onClick={handleAdd}>Add</button>

            ) : (

                <button onClick={handleUpdate}>Update</button>

            )}

            <h3>Total Students: {students.length}</h3>

            {students.map((e) => (

                <div key={e.id}>

                    <h3>{e.name}</h3>

                    <p>{e.email}</p>

                    <p>{e.age}</p>

                    <p>{e.course}</p>

                    <button onClick={() => handleEdit(e.id)}>
                        Edit
                    </button>

                    <button onClick={() => handleDelete(e.id)}>
                        Delete
                    </button>

                </div>

            ))}

        </div>
    );

};

export default App;
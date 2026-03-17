import { useState } from "react";

function To_Do_List({ to_do, set_to_do }) {

    const [edit_index, set_edit_index] = useState(null);
    const [edit_value, set_edit_value] = useState("");

    function edit_task(index) {
        set_edit_index(index);
        set_edit_value(to_do[index].task);
    };

    function delete_task(index) {
        set_to_do(to_do.filter((_, i) => {
            return i != index;
        }));
    };

    function update_task(index) {
        let new_value = edit_value.trim();
        if (!new_value) {
            return;
        };
        let updated_tasks = [...to_do];
        updated_tasks[index].task = new_value;
        set_to_do(updated_tasks);
        set_edit_index(null);
        set_edit_value("");
    };

    function cancel_task() {
        set_edit_index(null);
        set_edit_value("");
    };

    function toggle_task_done(index) {
        let updated_tasks = [...to_do];
        updated_tasks[index].is_done = !updated_tasks[index].is_done;
        set_to_do(updated_tasks);
    };

    return (

        <div className="h-auto w-full p-10 flex items-center justify-center gap-3 flex-col">

            {

                to_do.length == 0

                    ?

                    (

                        <p className="rounded-lg h-auto w-full text-center p-5 bg-blue-100">No Tasks!</p>

                    )

                    :

                    (

                        to_do.map((to_do_obj, index) => {

                            return (

                                <div key={index} className="to-do-box rounded-lg h-auto w-full m-auto p-3 bg-blue-100 flex items-center justify-between gap-3">

                                    {

                                        edit_index == index

                                            ?

                                            <input className="border outline-none h-full w-full p-2 bg-white" type="text" value={edit_value} onChange={(e) => set_edit_value(e.target.value)} onKeyDown={(e) => e.key == "Enter" && update_task(index)} />

                                            :

                                            <span className={`to-do h-full w-auto py-2 cursor-pointer ${to_do_obj.is_done ? "line-through text-gray-500" : ""}`} onClick={() => toggle_task_done(index)}>{to_do_obj.task}</span>

                                    }

                                    {

                                        !to_do_obj.is_done

                                        &&

                                        (

                                            <div className="button-box h-full w-auto flex items-center justify-center gap-3">

                                                {

                                                    edit_index == index

                                                        ?

                                                        (

                                                            <>

                                                                <button className="update-button rounded-lg h-auto w-auto p-2 bg-yellow-300 cursor-pointer disabled:cursor-not-allowed" onClick={() => update_task(index)} disabled={!edit_value.trim()}>Update</button>

                                                                <button className="update-button rounded-lg h-auto w-auto p-2 bg-yellow-300 cursor-pointer" onClick={cancel_task}>Cancel</button>

                                                            </>

                                                        )

                                                        :

                                                        (

                                                            <>

                                                                <button className="edit-button rounded-lg h-auto w-auto p-2 bg-green-500 cursor-pointer" onClick={() => edit_task(index)}>Edit</button>

                                                                <button className="delete-button rounded-lg h-auto w-auto p-2 bg-red-500 cursor-pointer" onClick={() => delete_task(index)}>Delete</button>

                                                            </>

                                                        )

                                                }

                                            </div>

                                        )

                                    }

                                </div>

                            );

                        })

                    )

            }

        </div>

    );

};

export default To_Do_List;
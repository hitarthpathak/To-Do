import { useState } from "react";

function To_Do_Input_Box({ to_do, set_to_do }) {

    const [input_value, set_input_value] = useState("");

    function add_task(e) {
        e.preventDefault();
        let new_task = input_value.trim();
        if (new_task) {
            let task_object = {
                task: new_task,
                is_done: false
            }
            set_to_do([...to_do, task_object]);
            set_input_value("");
        };
    };

    return (

        <form className="h-auto w-full p-10 flex items-center justify-center gap-3" onSubmit={add_task}>

            <input className="border rounded-lg outline-none h-auto w-auto p-2 text-xl" type="text" placeholder="Enter Your Task" value={input_value} onChange={(e) => set_input_value(e.target.value)} />

            <input className="border rounded-lg h-auto w-auto p-2 text-xl text-white bg-blue-500 cursor-pointer" type="submit" value="Add" />

        </form>

    );

};

export default To_Do_Input_Box;
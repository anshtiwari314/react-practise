import { useState, useOptimistic, startTransition } from "react";

// Simulated API call (takes 2 seconds, fails if text is "error")
async function saveTodoToServer(newTodo) {
    await new Promise(resolve => setTimeout(resolve, 2000));
    if (newTodo.toLowerCase() === "error") {
        throw new Error("Server failed to save!");
    }
    return newTodo;
}

export default function OptimisticTodo() {
    // 1. Real state (confirmed by the server)
    const [todos, setTodos] = useState(["Learn useMemo", "Learn useCallback"]);
    const [input, setInput] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    // 2. Optimistic state: shows `todos` normally, plus temporary items during async updates
    const [optimisticTodos, addOptimisticTodo] = useOptimistic(
        todos,
        (currentTodos, newTodoText) => [
            ...currentTodos,
            { text: newTodoText, sending: true } // Temporary optimistic item
        ]
    );

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const text = input;
        setInput("");
        setErrorMsg("");

        // 3. Wrap optimistic updates inside startTransition (or a <form action>)
        startTransition(async () => {
            // Immediately adds the item to UI with "(Sending...)"
            addOptimisticTodo(text);

            try {
                // Wait for the slow server (2 seconds)
                const savedText = await saveTodoToServer(text);

                // 4. Server succeeded: update real state.
                // React automatically replaces the optimistic item with this real one.
                setTodos(prev => [...prev, savedText]);
            } catch (err) {
                // 5. Server failed: React automatically rolls back `optimisticTodos`
                // to match the real `todos` state!
                setErrorMsg(`Failed to add "${text}". Reverted!`);
            }
        });
    };

    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <form onSubmit={handleAdd}>
                <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder='Type a todo (or "error" to test rollback)'
                />
                <button type="submit">Add Todo</button>
            </form>

            {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}

            <ul>
                {optimisticTodos.map((todo, index) => {
                    // Handle both strings (real) and objects (optimistic)
                    const isSending = typeof todo === "object" && todo.sending;
                    const label = isSending ? todo.text : todo;

                    return (
                        <li key={index} style={{ opacity: isSending ? 0.5 : 1 }}>
                            {label} {isSending && <small>(Saving...)</small>}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

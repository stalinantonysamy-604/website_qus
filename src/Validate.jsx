import { useState } from "react"


const Validate = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});


    const handleSubmit = (e) => {
        e.preventDefault();

        let formErrors = {};
        if (!username.trim()) {
            formErrors.username = "Username is required"
        }

        if (!password) {
            formErrors.password = "Password is required"
        }
        else if (password.length < 6) {
            formErrors.password = "Password must be atleast 6 characters"
        }
        setErrors(formErrors);

        if (Object.keys(formErrors).length === 0) {
            alert("Form submitted successfully!");
            console.log("Form submitted successfully!")
        }
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <h3>Username : </h3>
                    <input type="text" placeholder="Type username" value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    {errors.username && <p style={{ color: "red" }}>{errors.username}</p>}
                </div>
                <div>
                    <h3>Password : </h3>
                    <input type="password" placeholder="Type password" value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
                </div>
                <br />
                <button type="submit">Login</button>
            </form>
        </div>
    )
}

export default Validate

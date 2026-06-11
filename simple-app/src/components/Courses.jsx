

import React from 'react'

function Courses() {
    const courses = ["java", "dsa", "web"];

    return (
        <div>
            <h3 style={{ color: "gold" }}>List of courses</h3>

            <ul style={{ color: "greenyellow" }}>
                {
                    courses.map((c, index) => (
                        <li key={index}>
                            {c}
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}

export default Courses
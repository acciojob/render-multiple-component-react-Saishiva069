
import React from "react";

function App() {
  const projects = [
    {
      name: "Pet Heaven",
      description: "An online pet store where users can buy pet products."
    },
    {
      name: "Food Ordering System",
      description: "A web application for ordering food online."
    },
    {
      name: "Student Management System",
      description: "An application to manage student information."
    }
  ];

  return (
    <div className="ns-wrapper">
      {projects.map((project, index) => (
        <div key={index}>
          <h1 data-ns-test="project-name">
            {project.name}
          </h1>

          <h6 data-ns-test="project-description">
            {project.description}
          </h6>
        </div>
      ))}
    </div>
  );
}

export default App;

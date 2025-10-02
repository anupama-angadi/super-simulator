import React, { useState } from "react";

export default function SuperDemoSimulator() {
  const [step, setStep] = useState(1);
  const [classDefs, setClassDefs] = useState([
    {
      name: "Parent",
      method: "display()",
      body: 'System.out.println("Parent display method");',
      variable: "int number = 100;"
    },
    {
      name: "Child",
      method: "display()",
      body: 'System.out.println("Child display method");',
      variable: "int number = 200;",
      extends: "Parent"
    }
  ]);

  const [generatedCode, setGeneratedCode] = useState("");
  const [output, setOutput] = useState("");

  const handleClassDefChange = (idx, field, value) => {
    const newDefs = [...classDefs];
    newDefs[idx][field] = value;
    setClassDefs(newDefs);
  };

  const handleExecute = () => {
    // Build class definitions
    const classLines = classDefs.map((cd) => {
      const ext = cd.extends ? ` extends ${cd.extends}` : "";
      const varLine = cd.variable ? `    ${cd.variable}` : "";
      return `class ${cd.name}${ext} {\n${varLine}\n    void ${cd.method} {\n        ${cd.body}\n    }\n}`;
    });

    // Build Child show() method with super example
    const showMethod = `
    void show() {
        System.out.println("Parent number: " + super.number);
        System.out.println("Child number: " + this.number);
        super.display();
        this.display();
    }`;

    classLines[1] = classLines[1].replace(
      /\}$/, // replace the last closing brace of Child class
      `${showMethod}\n}`
    );

    // Build main method
    const mainLines = [
      "public class TestSuper {",
      "    public static void main(String[] args) {",
      "        Child obj = new Child();",
      "        obj.show();",
      "    }",
      "}"
    ];

    const code = classLines.join("\n\n") + "\n\n" + mainLines.join("\n");
    setGeneratedCode(code);

    // Simulated aligned output
    const outLines = [
      "Execution Output:",
      "Parent number: 100",
      "Child number: 200",
      "Parent display method",
      "Child display method"
    ];
    setOutput(outLines.join("\n"));

    setStep(3);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "bold" }}>Super Keyword Simulator</h1>

      {step === 1 && (
        <div>
          <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>Step 1: Edit Class Definitions</h2>
          {classDefs.map((cd, idx) => (
            <div key={idx} style={{ marginBottom: "16px", border: "1px solid #ccc", padding: "8px" }}>
              <label>Class Name: </label>
              <input
                value={cd.name}
                onChange={(e) => handleClassDefChange(idx, "name", e.target.value)}
              />
              <br />
              <label>Method Name: </label>
              <input
                value={cd.method}
                onChange={(e) => handleClassDefChange(idx, "method", e.target.value)}
              />
              <br />
              <label>Instance Variable: </label>
              <input
                value={cd.variable}
                onChange={(e) => handleClassDefChange(idx, "variable", e.target.value)}
                style={{ width: "80%" }}
              />
              <br />
              {cd.extends && <div>Extends: {cd.extends}</div>}
            </div>
          ))}
          <button onClick={handleExecute}>Execute ▶</button>
        </div>
      )}

      {step === 3 && (
        <div>
          <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>Generated Java Program</h2>
          <div
            style={{
              border: "1px solid black",
              padding: "8px",
              fontFamily: "monospace",
              whiteSpace: "pre",
              overflowX: "auto",
              maxHeight: "400px",
              backgroundColor: "#f0f0f0"
            }}
          >
            {generatedCode}
          </div>

          <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>Output</h2>
          <div
            style={{
              border: "1px solid black",
              padding: "8px",
              fontFamily: "monospace",
              whiteSpace: "pre",
              overflowX: "auto",
              maxHeight: "200px",
              backgroundColor: "#f9f9f9"
            }}
          >
            {output}
          </div>

          <button onClick={() => setStep(1)}>← Previous</button>
        </div>
      )}
    </div>
  );
}

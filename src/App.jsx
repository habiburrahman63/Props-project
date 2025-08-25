import Student from "./component/Student";

function App() {
  const studentInfo = [
    {
      Name: "Habibur Rahman",
      Age: 12,
    },
    {
      Name: "Ahmed Shakil",
      Age: 12,
    },
    {
      Name: "Omar Faruk",
      Age: 12,
    },
    {
      Name: "Ahmed Maruf",
      Age: 12,
    },
  ];

  const toMap = studentInfo.map((item) => {
    return <Student detels={item}></Student>;
  });

  return <div>{toMap}</div>;
}

export default App;

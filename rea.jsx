import { useState } from "react";

const STUDENT_NAME = "EJE PRECIOUS CHIGOZIEM";
const STUDENT_ID = "VUGSEN2514000";
const PASSWORD = "veritas@1234";

function CustomerLogin() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const login = (e) => {
    e.preventDefault();

    if (userId === STUDENT_ID && password === PASSWORD) {
      setMessage(`${STUDENT_ID} Login in successfully`);
    } else {
      setMessage("Incorrect user credentials");
    }
  };

  return (
    <div>
      <h2>Customer Login</h2>

      <form onSubmit={login}>
        <input
          type="text"
          placeholder="Enter Student ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>

      <h3>{message}</h3>
    </div>
  );
}

function StudentRegistration() {
  const [student, setStudent] = useState({
    fullName: STUDENT_NAME,
    matricNo: STUDENT_ID,
    department: "",
    level: "",
    email: "",
  });

  const [dictionary, setDictionary] = useState({});

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const registerStudent = (e) => {
    e.preventDefault();

    const studentDictionary = {
      studentDetails: student,
    };

    setDictionary(studentDictionary);
  };

  return (
    <div>
      <h2>Student Registration App</h2>

      <form onSubmit={registerStudent}>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={student.fullName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="matricNo"
          placeholder="Matric Number"
          value={student.matricNo}
          onChange={handleChange}
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={student.department}
          onChange={handleChange}
        />

        <input
          type="text"
          name="level"
          placeholder="Level"
          value={student.level}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={student.email}
          onChange={handleChange}
        />

        <button type="submit">Register</button>
      </form>

      <h3>Student Dictionary</h3>
      <pre>{JSON.stringify(dictionary, null, 2)}</pre>
    </div>
  );
}

function Blog() {
  const [openPost, setOpenPost] = useState(null);

  const posts = [
    {
      id: 1,
      title: "My First Day in School",
      body: "My name is EJE PRECIOUS CHIGOZIEM with matric number VUGSEN2514000. My first day in school was interesting because I met new friends, lecturers, and classmates.",
    },
    {
      id: 2,
      title: "Why I Love Technology",
      body: "Technology makes life easier by helping people communicate, learn, work, and solve problems faster. As a student, technology helps me study and practice coding.",
    },
    {
      id: 3,
      title: "The Importance of Education",
      body: "Education is important because it gives knowledge, builds confidence, and prepares students for the future. It also helps people make better decisions in life.",
    },
    {
      id: 4,
      title: "Learning React",
      body: "React is a JavaScript library used for building user interfaces. It makes it easy to create reusable components and manage changes on a webpage.",
    },
    {
      id: 5,
      title: "My Career Goal",
      body: "My career goal is to become a skilled software developer who can build useful applications that solve real problems in society.",
    },
  ];

  return (
    <div>
      <h2>{STUDENT_ID} Blog</h2>

      {posts.map((post) => (
        <div key={post.id}>
          <h3>{post.title}</h3>

          <p>
            {openPost === post.id
              ? post.body
              : post.body.substring(0, 80) + "..."}
          </p>

          <button onClick={() => setOpenPost(openPost === post.id ? null : post.id)}>
            {openPost === post.id ? "Show Less" : "Read More"}
          </button>
        </div>
      ))}
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>React Exam Practice</h1>

      <CustomerLogin />
      <hr />

      <StudentRegistration />
      <hr />

      <Blog />
    </div>
  );
}

export default App;
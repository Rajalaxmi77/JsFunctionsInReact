import Gallery, { TodoList } from './components/Gallery.tsx'
import Picture from './components/Picture.tsx'
import { Profile } from './components/Gallery.tsx';
import { useState } from 'react';
import Header from './components/header.tsx';
import { getImageUrl } from './Utils.tsx';


function App() {
 

  return (
    <>
     <Header />
     
    
    <List/>
    <TeaSet/>
    <PackingList/>
      <Picture/>
      <Gallery/>
      <Profile/>
      <TodoList/>
      <Form/>
      <Form2/>
      <Pic/>
      <EditProfile/>
      <MovingDot/>
      <Button/>
      <Card>
      <h1>Describing the UI</h1>
      <hr />
      <Avatar
      size={100}
      person={{
        name:'Rajalaxmi',
        imageId:'YfeOqp2'
      }}
      />

      
    </Card>
    </>
  )
}

export default App



// Rendering lists 
function List() {
  // Data array
  const people = [
    {
      id: 0,
      name: "Creola Katherine Johnson",
      profession: "mathematician",
      accomplishment: "spaceflight calculations and major contributions to NASA missions spaceflight calculations and major contributions to NASA missions.",
      imageId: "MK3eW3A",
    },
    {
      id: 1,
      name: "Mario José Molina-Pasquel Henríquez",
      profession: "chemist",
      accomplishment: "discovery of Arctic ozone hole, saving our planet’s atmosphere spaceflight calculations and major contributions to NASA missions.",
      imageId: "mynHUSa",
    },
    {
      id: 2,
      name: "Mohammad Abdus Salam",
      profession: "physicist",
      accomplishment: "electromagnetism theory and Nobel Prize contributions in physics spaceflight calculations and major contributions to NASA missions.",
      imageId: "bE7W1ji",
    },
    {
      id: 3,
      name: "Percy Lavon Julian",
      profession: "chemist",
      accomplishment: "pioneering cortisone drugs, steroids and birth control pills spaceflight calculations and major contributions to NASA missions.",
      imageId: "IOjWm71",
    },
    {
      id: 4,
      name: "Subrahmanyan Chandrasekhar",
      profession: "astrophysicist",
      accomplishment: "white dwarf star mass calculations and astrophysics research spaceflight calculations and major contributions to NASA missions.",
      imageId: "lrWQx8l",
    },
  ];

  // State for filtering
  const [showFull, setShowfull] = useState("all");

  // State to track "show more" for each person
  const [expandedIds, setExpandedIds] = useState([]);

  // Utility function for image
  function getImageUrl(person) {
    return "https://i.imgur.com/" + person.imageId + "s.jpg";
  }

  // Utility function for truncating text
  function getDescription(text, personId) {
    const isExpanded = expandedIds.includes(personId);
    if (isExpanded) return text;
    return text.length > 90 ? text.slice(0, 90) + "..." : text;
  }

  // Toggle show more/less for one person
  function toggleExpand(id) {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  // Filter list
  const filteredPeople =
    showFull === "all"
      ? people
      : people.filter((p) => p.profession === showFull);

  return (
    <article>
      <h1>Scientists</h1>

      {/* Filter buttons */}
      <div style={{ marginBottom: "1rem" }}>
        <button onClick={() => setShowfull("all")}>All</button>
        <button onClick={() => setShowfull("mathematician")}>
          Mathematician
        </button>
        <button onClick={() => setShowfull("chemist")}>Chemist</button>
        <button onClick={() => setShowfull("physicist")}>
          Physicist
        </button>
        <button onClick={() => setShowfull("astrophysicist")}>
          Astrophysicist
        </button>
      </div>

      {/* List of people */}
      <ul>
        {filteredPeople.map((person) => (
          <li key={person.id} style={{ marginBottom: "1rem" }}>
            <img src={getImageUrl(person)} alt={person.name} width="100" />
            <p>
              <b>{person.name}</b> ({person.profession})
            </p>
            <p>{getDescription(person.accomplishment, person.id)}</p>

            <button onClick={() => toggleExpand(person.id)}>
              {expandedIds.includes(person.id) ? "Show Less" : "Show More"}
            </button>
          </li>
        ))}
      </ul>
    </article>
  );
}

// upto this

// Passing props to a component and Card used in App ()

function Avatar({ person, size }) {
  return (
    <>
    <img
      className="avatar"
      src={getImageUrl(person)}
      alt={person.name}
      width={size}
      height={size}
    />
    <h1>{person.name}</h1>
    </>
  );
}

 function Card({ children }) {
  return (
    <div className="card">
      {children}
    </div>
  );
}
// up to this 

// Conditional rendering

function Item({ name, isPacked }) {
  return (
    <li className="item">
      {name} {isPacked && '✅'}
    </li>
  );
}

 function PackingList() {
  return (
    <section>
      <h1>Sally Ride's Packing List</h1>
      <ul>
        <Item
          isPacked={true}
          name="Space suit"
        />
        <Item
          isPacked={true}
          name="Helmet with a golden leaf"
        />
        <Item
          isPacked={false}
          name="Photo of Tam"
        />
      </ul>
    </section>
  );
}
// upto this


let guest = 0;

// function Cup() {
//   // Bad: changing a preexisting variable!
//   guest = guest + 1;
//   return <h2>Tea cup for guest #{guest}</h2>;
// }

//  function TeaSet() {
//   return (
//     <>
//       <Cup />
//       <Cup />
//       <Cup />
//     </>
//   );
// }

function Cup({ guest }) {
  return <h2>Tea cup for guest #{guest}</h2>;
}

function TeaSet() {
  return (
    <>
      <Cup guest={1} />
      <Cup guest={2} />
      <Cup guest={3} />
    </>
  );
}



export function Form({
  status = 'empty'
}) {
  if (status === 'success') {
    return <h1>That's right!</h1>
  }
  return (
    <>
      <h2>City quiz</h2>
      <p>
        In which city is there a billboard that turns air into drinkable water?
      </p>
      <form>
        <textarea />
        <br />
        <button>
          Submit
        </button>
      </form>
    </>
  )
}

export function Form2({
  // Try 'submitting', 'error', 'success':
  status = 'empty'
}) {
  if (status === 'success') {
    return <h1>That's right!</h1>
  }
  return (
    <>
      <h2>City quiz</h2>
      <p>
        In which city is there a billboard that turns air into drinkable water?
      </p>
      <form>
        <textarea disabled={
          status === 'submitting'
        } />
        <br />
        <button disabled={
          status === 'empty' ||
          status === 'submitting'
        }>
          Submit
        </button>
        {status === 'error' &&
          <p className="Error">
            Good guess but a wrong answer. Try again!
          </p>
        }
      </form>
      </>
  );
}

export function Pic() {
  return (
    <div className="background background--active">
      <img
        className="picture"
        alt="Rainbow houses in Kampung Pelangi, Indonesia"
        src="https://i.imgur.com/5qwVYb1.jpeg"
      />
    </div>
  );
}

export function EditProfile() {
  return (
    <form>
      <label>
        First name:{' '}
        <b>Jane</b>
        <input />
      </label>
      <label>
        Last name:{' '}
        <b>Jacobs</b>
        <input />
      </label>
      <button type="submit">
        Edit Profile
      </button>
      <p><i>Hello, Jane Jacobs!</i></p>
    </form>
  );
}

export function MovingDot() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0
  });
  return (
    <div
      onPointerMove={e => {
        setPosition({
          x: e.clientX,
          y: e.clientY
        });
      }}
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
      }}>
      <div style={{
        position: 'absolute',
        backgroundColor: 'red',
        borderRadius: '50%',
        transform: `translate(${position.x}px, ${position.y}px)`,
        left: -10,
        top: -10,
        width: 20,
        height: 20,
      }} />
    </div>
  )
}

// 2-Adding Interactivity

 function Button() {
  function handleClick() {
    alert('You clicked me!');
  }

  return (
    <>
    <hr />
    <h1>Adding Interactivity</h1>
    <hr />
    <button onClick={handleClick}>
      Click me
    </button>
    </>
  );
}



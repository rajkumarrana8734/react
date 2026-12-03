import ProfileCard from './components/profilecard';
import './App.css';

function App() {
  return (
    <div className="app-container"> 
      <h1>Developer Directory</h1>
      <div className="cards-grid">
        <ProfileCard
          name="Aarav Patel"
          role="Frontend Developer"
          skills={['HTML', 'CSS', 'JavaScript', 'React']}
          isAvailable={true}
        />

        <ProfileCard
          name="Riya Sharma"
          role="Full Stack Engineer"
          skills={['React', 'Node.js', 'MongoDB']}
          isAvailable={false}
        />

        <ProfileCard
          name="Kabir Verma"
          role="UI/UX & Frontend Dev"
          skills={['Figma', 'CSS', 'JavaScript']}
          isAvailable={false}
        />
      </div>
    </div>
  );
}

export default App;
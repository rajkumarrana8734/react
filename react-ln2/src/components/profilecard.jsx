import { CustomButton } from './custombuttob';

function ProfileCard({ name, role, skills, isAvailable }) {
  return (
    <div className="card">
      <div className="card-header">
        <h2>{name}</h2>
        <span className={isAvailable ? 'badge available' : 'badge busy'}>
          {isAvailable ? 'Available for Hire' : 'Busy'}
        </span>
      </div>

      <p className="role">{role}</p>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <span key={index} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>

      <CustomButton text="View GitHub" />
    </div>
  );
}

export default ProfileCard;
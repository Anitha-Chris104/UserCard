import PropTypes from "prop-types";

const UserData = [
  {
    name: "Deborah Gloria",
    job: "UI/UX Designer",
    projects: 12,
    followers: 45,
    rank: "#8",
    para: "lorem10 ipsum dolor sit amet consectetur adipisicing elit. Placeat, autem!",
    skills: [
      "HTML/CSS",
      "Javascript",
      "React",
      "Nodejs",
      "SQL",
      "Expressjs",
      "Mongodb",
    ],
    online: true,
    profile: "images/img1.jpg",
  },
  {
    name: "Paul joyson",
    job: "UI/UX Designer",
    projects: 12,
    followers: 45,
    rank: "#8",
    para: "lorem10 ipsum dolor sit amet consectetur adipisicing elit. Placeat, autem!",
    skills: [
      "HTML/CSS",
      "Javascript",
      "React",
      "Nodejs",
      "SQL",
      "Expressjs",
      "Mongodb",
    ],
    online: true,
    profile: "images/img2.jpg",
  },
  {
    name: "Milton brando",
    job: "UI/UX Designer",
    projects: 12,
    followers: 45,
    rank: "#8",
    para: "lorem10 ipsum dolor sit amet consectetur adipisicing elit. Placeat, autem!",
    skills: [
      "HTML/CSS",
      "Javascript",
      "React",
      "Nodejs",
      "SQL",
      "Expressjs",
      "Mongodb",
    ],
    online: true,
    profile: "images/img3.jpg",
  },
  {
    name: "Brian joseph",
    job: "Software developer",
    projects: 18,
    followers: 95,
    rank: "#7",
    para: "A developer is a professional who designs, creates, and maintains computer software",
    skills: [
      "HTML/CSS",
      "Javascript",
      "React",
      "Nodejs",
      "Mongodb",
      "AWS",
      "Nest js",
    ],
    online: false,
    profile: "images/img4.jpg",
  },
  {
    name: "Sarah jones",
    job: "Fullstack developer",
    projects: 111,
    followers: 955,
    rank: "#1",
    para: "A developer is a professional who designs, creates, and maintains computer software",
    skills: [
      "HTML/CSS",
      "Javascript",
      "React",
      "Nodejs",
      "Mongodb",
      "AWS",
      "Nest js",
      "Docker",
      "Kubernetes",
    ],
    online: false,
    profile: "images/img5.jpg",
  },
  {
    name: "Anitha",
    job: "Fullstack developer",
    projects: 111,
    followers: 955,
    rank: "#1",
    para: "A developer is a professional who designs, creates, and maintains computer software",
    skills: [
      "HTML/CSS",
      "Javascript",
      "React",
      "Nodejs",
      "Mongodb",
      "AWS",
      "Nest js",
      "Docker",
      "Kubernetes",
    ],
    online: false,
    profile: "images/img6.jpg",
  },
];
function User(props) {
  return (
    <div className="card-container">
      {/* <span className={`dot ${isOnline ? "online" : "offline"}`}></span> */}
      <div className="dotimg">
        <img src={props.profile} alt={props.name} width={120} height={120} />
        <div className={props.online ? "dot online" : "dot offline"}></div>
      </div>
      <h3>{props.name}</h3>
      <p className="job">{props.job}</p>

      <div className="about">
        <h5>Projects {props.projects}</h5>
        <h5>|</h5>
        <h5>Followers {props.followers}</h5>
        <h5>|</h5>
        <h5>Rank {props.rank}</h5>
      </div>
      <div className="social">
        <img src="images/facebook.png" alt="Facebook" />
        <img src="images/instagram.png" alt="Instagram" />
        <img src="images/whatsapp.png" alt="WhatsApp" />
      </div>
      <p className="para">{props.para}</p>
      <div className="skills">
        <ul>
          {props.skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </div>
      <div className="button">
        <button className="primary">download CV</button>
        <button className="primary outline">Hire me</button>
      </div>
    </div>
  );
}
const App = () => {
  return (
    <>
      {UserData.map((user, index) => {
        return (
          <User
            key={index}
            name={user.name}
            job={user.job}
            projects={user.projects}
            followers={user.followers}
            rank={user.rank}
            para={user.para}
            skills={user.skills}
            online={user.online}
            profile={user.profile}
          />
        );
      })}
    </>
  );
};
export default App;

User.propTypes = {
  name: PropTypes.string.isRequired,
  job: PropTypes.string.isRequired,
  projects: PropTypes.number.isRequired,
  followers: PropTypes.number.isRequired,
  rank: PropTypes.string.isRequired,
  para: PropTypes.string.isRequired,
  skills: PropTypes.arrayOf(PropTypes.string).isRequired,
  online: PropTypes.bool.isRequired,
  profile: PropTypes.string.isRequired,
};

{
  /* <User
      name="Deborah Gloria"
      job="UI/UX Designer"
      projects="12"
      followers="45"
      rank="#8"
      para="lorem10 ipsum dolor sit amet consectetur adipisicing elit. Placeat, autem!"
      skills={[
        "HTML/CSS",
        "Javascript",
        "React",
        "Nodejs",
        "SQL",
        "Expressjs",
        "Mongodb",
      ]}
      online={true}
    /> */
}

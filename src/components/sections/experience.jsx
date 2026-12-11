import resume from '../../assets/files/zamolin-maksim.pdf';
import data from '../../data/data.json';

const Experience = () => {
    return (
        <section id="experience" className="section section-about reveal-item">
            <ul className="groups-list">
                {data.experience.map((year) => (
                    <li className="group" key={year.id}>
                        <div className='group-hover-bg'></div>
                        <div className="group-header">
                            {year.period}
                        </div>
                        <div className="group-body">
                            <h3>{year.position}</h3>
                            <p>{year.description}</p>
                            <ul className="skills">
                                {year.stack.map((skill) => (
                                    <li className="skill" key={skill}>{skill}</li>
                                ))}
                            </ul>
                        </div>
                    </li>
                ))}
            </ul>
            <a className="external link" href={resume} target="_blank">Посмотреть мое резюме</a>
        </section>
    )
}

export default Experience;
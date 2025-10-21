import React, { useRef } from "react";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { Link } from "react-router-dom";
import "./Resume.css";

const Resume = ({ resumeData }) => {
  const resumeRef = useRef();

  const handleDownload = () => {
    const input = resumeRef.current;
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${resumeData.name || "resume"}.pdf`);
    });
  };

  return (
    <div className="resume-wrapper">
      {/* --- Top Navigation Button --- */}
      <div className="button-container">
        <Link to="/">
          <button className="home-btn">
            <i className="fas fa-arrow-left" style={{ marginRight: "10px" }}></i>
            Home
          </button>
        </Link>
      </div>

      {/* --- Resume Layout --- */}
      <div id="resume" className="resume-container" ref={resumeRef}>
        {/* Header */}
        <div className="header1">
          <h1>{resumeData.name || "Your Name"}</h1>
          <h4 className="headerh1">{resumeData.title || "Your Title"}</h4>
        </div>

        <div className="content">
          {/* --- LEFT COLUMN --- */}
          <div className="left-column1">
            {/* CONTACT */}
            {resumeData.contact && (
              <section>
                <h3>
                  <i className="fas fa-address-book"></i> Contact
                </h3>
                <p>
                  <i className="fas fa-phone-alt"></i>{" "}
                  {resumeData.contact.phone || "Not Provided"}
                </p>
                <p>
                  <i className="fas fa-envelope"></i>{" "}
                  {resumeData.contact.email || "Not Provided"}
                </p>
                {resumeData.contact.linkedin && (
                  <p>
                    <i className="fab fa-linkedin"></i>{" "}
                    <a
                      href={resumeData.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                  </p>
                )}
                {resumeData.contact.github && (
                  <p>
                    <i className="fab fa-github"></i>{" "}
                    <a
                      href={resumeData.contact.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  </p>
                )}
                {resumeData.contact.address && (
                  <p className="contact-address">
                    <i className="fas fa-map-marker-alt"></i>{" "}
                    {resumeData.contact.address}
                  </p>
                )}
              </section>
            )}

            {/* SKILLS */}
            {resumeData.skills?.length > 0 && (
              <section>
                <h3>
                  <i className="fas fa-cogs"></i> Skills
                </h3>
                <ul className="two-column-list">
                  {resumeData.skills.map((skill, index) => (
                    <li className="two-column-item" key={index}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* CERTIFICATES */}
            {resumeData.certificates?.length > 0 && (
              <section>
                <h3>
                  <i className="fas fa-award"></i> Certificates
                </h3>
                <ul>
                  {resumeData.certificates.map((cert, index) => (
                    <li key={index}>{cert}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* LANGUAGES */}
            {resumeData.languages?.length > 0 && (
              <section>
                <h3>
                  <i className="fas fa-globe-americas"></i> Languages
                </h3>
                <ul className="two-column-list">
                  {resumeData.languages.map((lang, index) => (
                    <li className="two-column-item" key={index}>
                      {lang}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* STRENGTHS */}
            {resumeData.strengths?.length > 0 && (
              <section>
                <h3>
                  <i className="fas fa-lightbulb"></i> Strengths
                </h3>
                <ul className="two-column-list">
                  {resumeData.strengths.map((item, index) => (
                    <li key={index} className="two-column-item">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* --- RIGHT COLUMN --- */}
          <div className="right-column">
            {/* PROFILE */}
            {resumeData.profileText && (
              <section>
                <h3>
                  <i className="fas fa-user"></i> Profile
                </h3>
                <p>{resumeData.profileText}</p>
              </section>
            )}

            {/* EDUCATION */}
            {resumeData.education?.length > 0 && (
              <section>
                <h3>
                  <i className="fas fa-graduation-cap"></i> Education
                </h3>
                <ul className="education-list">
                  {resumeData.education.map((edu, index) => (
                    <li className="education-item" key={index}>
                      <h4>{edu.degree}</h4>
                      <p>{edu.institution}</p>
                      <p>
                        {edu.startYear} - {edu.endYear}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* EXPERIENCE */}
            {resumeData.experience?.length > 0 && (
              <section>
                <h3>
                  <i className="fas fa-briefcase"></i> Work Experience
                </h3>
                <ul className="experience-list">
                  {resumeData.experience.map((exp, index) => (
                    <li className="experience-item" key={index}>
                      <h4>{exp.position}</h4>
                      <p>{exp.company}</p>
                      <p>
                        {exp.startMonth} {exp.startYear} - {exp.endMonth}{" "}
                        {exp.endYear}
                      </p>
                      {exp.internships && <p>{exp.internships}</p>}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* PROJECTS */}
            {resumeData.projects?.length > 0 && (
              <section>
                <h3>
                  <i className="fas fa-code"></i> Projects
                </h3>
                <ul>
                  {resumeData.projects.map((project, index) => (
                    <li key={index}>
                      <strong>{project.name}</strong> — {project.description}
                      {project.link && (
                        <div>
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View Project
                          </a>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* ACHIEVEMENTS */}
            {resumeData.achievements?.length > 0 && (
              <section>
                <h3>
                  <i className="fas fa-trophy"></i> Achievements
                </h3>
                <ul>
                  {resumeData.achievements.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* PERSONAL MOTTO */}
            {resumeData.quote && (
              <section>
                <h3>
                  <i className="fas fa-quote-left"></i> Personal Motto
                </h3>
                <blockquote>{resumeData.quote}</blockquote>
              </section>
            )}
          </div>
        </div>
      </div>

      {/* --- Download Button --- */}
      <div className="download-button-container">
        <button className="download-btn" onClick={handleDownload}>
          <i className="fas fa-download"></i> Download Resume
        </button>
      </div>
    </div>
  );
};

export default Resume;

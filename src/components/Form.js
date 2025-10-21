import React, { useState } from 'react';
import './Form.css';

const Form = ({
    formData,
    handleChange,
    handleArrayChange,
    addSkill,
    addEducation,
    addCertificate,
    addLanguage,
    handleAddExperience,
    handleNestedArrayChange,
    handleSubmit,
    handleDelete
}) => {
    const [errors, setErrors] = useState({});

    // ✅ Field validation logic
    const validateField = (name, value) => {
        let errorMsg = '';

        if (name === 'contact.phone') {
            const phoneRegex = /^[0-9]{10,15}$/;
            if (!phoneRegex.test(value)) {
                errorMsg = 'Phone number must be 10–15 digits.';
            }
        }

        if (name === 'contact.email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                errorMsg = 'Please enter a valid email address.';
            }
        }

        setErrors(prev => ({ ...prev, [name]: errorMsg }));
    };

    // ✅ Handle input changes with validation
    const handleValidatedChange = (e) => {
        handleChange(e);
        validateField(e.target.name, e.target.value);
    };

    return (
        <form onSubmit={handleSubmit} className="form-container">
            {/* 👤 Personal Info */}
            <h2><i className="fas fa-user"></i> Personal Info</h2>
            <input
                className="form-input"
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
            />
            <input
                className="form-input"
                type="text"
                name="title"
                placeholder="Professional Title (e.g., Full Stack Developer)"
                value={formData.title}
                onChange={handleChange}
                required
            />

            {/* 📞 Contact Info */}
            <h2><i className="fas fa-address-book"></i> Contact Info</h2>
            <input
                className={`form-input ${errors['contact.phone'] ? 'input-error' : ''}`}
                type="text"
                name="contact.phone"
                placeholder="Phone Number"
                value={formData.contact.phone}
                onChange={handleValidatedChange}
                required
            />
            {errors['contact.phone'] && <p className="error-text">{errors['contact.phone']}</p>}

            <input
                className={`form-input ${errors['contact.email'] ? 'input-error' : ''}`}
                type="email"
                name="contact.email"
                placeholder="Email Address"
                value={formData.contact.email}
                onChange={handleValidatedChange}
                required
            />
            {errors['contact.email'] && <p className="error-text">{errors['contact.email']}</p>}

            <input
                className="form-input"
                type="text"
                name="contact.linkedin"
                placeholder="LinkedIn Profile URL"
                value={formData.contact.linkedin}
                onChange={handleChange}
            />
            <input
                className="form-input"
                type="text"
                name="contact.github"
                placeholder="GitHub Profile URL"
                value={formData.contact.github}
                onChange={handleChange}
            />
            <input
                className="form-input"
                type="text"
                name="contact.address"
                placeholder="Location / Address"
                value={formData.contact.address}
                onChange={handleChange}
            />

            {/* 🧩 Profile */}
            <h2><i className="fas fa-user-tie"></i> Profile</h2>
            <select
                className="form-input"
                name="profile"
                onChange={handleChange}
                value={formData.profile}
                required
            >
                <option value="">Select Profile</option>
                <option value="fullStack">Full Stack Developer</option>
                <option value="software">Software Developer</option>
                <option value="mernStack">MERN Stack Developer</option>
                <option value="appDeveloper">App Developer</option>
                <option value="frontEnd">Front End Developer</option>
            </select>
            <textarea
                className="form-input textarea"
                name="profileText"
                placeholder="Write a short professional summary..."
                value={formData.profileText}
                onChange={handleChange}
            />

            {/* ⚙️ Skills */}
            <h2><i className="fas fa-cogs"></i> Skills</h2>
            {formData.skills.map((skill, index) => (
                <div key={index} className="form-group">
                    <input
                        className="form-input"
                        type="text"
                        placeholder="Enter a skill"
                        value={skill}
                        onChange={(e) => handleArrayChange(e, index, 'skills')}
                    />
                    <button
                        type="button"
                        className="delete-button"
                        onClick={() => handleDelete(index, 'skills')}
                    >
                        Delete
                    </button>
                </div>
            ))}
            <button type="button" className="add-button" onClick={addSkill}>
                Add Skill
            </button>

            {/* 🎓 Education */}
            <h2><i className="fas fa-graduation-cap"></i> Education</h2>
            {formData.education.map((edu, index) => (
                <div key={index} className="nested-form-group">
                    <input
                        className="form-input"
                        type="text"
                        placeholder="Degree"
                        value={edu.degree}
                        onChange={(e) => handleNestedArrayChange(e, index, 'degree', 'education')}
                        required
                    />
                    <input
                        className="form-input"
                        type="text"
                        placeholder="Institution"
                        value={edu.institution}
                        onChange={(e) => handleNestedArrayChange(e, index, 'institution', 'education')}
                        required
                    />
                    <input
                        className="form-input"
                        type="text"
                        placeholder="Start Year"
                        value={edu.startYear}
                        onChange={(e) => handleNestedArrayChange(e, index, 'startYear', 'education')}
                        required
                    />
                    <input
                        className="form-input"
                        type="text"
                        placeholder="End Year"
                        value={edu.endYear}
                        onChange={(e) => handleNestedArrayChange(e, index, 'endYear', 'education')}
                        required
                    />
                    <button
                        type="button"
                        className="delete-button"
                        onClick={() => handleDelete(index, 'education')}
                    >
                        Delete
                    </button>
                </div>
            ))}
            <button type="button" className="add-button" onClick={addEducation}>
                Add Education
            </button>

            {/* 💼 Experience */}
            <h2><i className="fas fa-briefcase"></i> Experience</h2>
            {formData.experience.map((exp, index) => (
                <div key={index} className="nested-form-group">
                    <input
                        className="form-input"
                        type="text"
                        placeholder="Position"
                        value={exp.position}
                        onChange={(e) => handleNestedArrayChange(e, index, 'position', 'experience')}
                    />
                    <input
                        className="form-input"
                        type="text"
                        placeholder="Company"
                        value={exp.company}
                        onChange={(e) => handleNestedArrayChange(e, index, 'company', 'experience')}
                    />
                    <input
                        className="form-input"
                        type="text"
                        placeholder="Start Month"
                        value={exp.startMonth}
                        onChange={(e) => handleNestedArrayChange(e, index, 'startMonth', 'experience')}
                    />
                    <input
                        className="form-input"
                        type="text"
                        placeholder="Start Year"
                        value={exp.startYear}
                        onChange={(e) => handleNestedArrayChange(e, index, 'startYear', 'experience')}
                    />
                    <input
                        className="form-input"
                        type="text"
                        placeholder="End Month"
                        value={exp.endMonth}
                        onChange={(e) => handleNestedArrayChange(e, index, 'endMonth', 'experience')}
                    />
                    <input
                        className="form-input"
                        type="text"
                        placeholder="End Year"
                        value={exp.endYear}
                        onChange={(e) => handleNestedArrayChange(e, index, 'endYear', 'experience')}
                    />
                    <textarea
                        className="form-input textarea"
                        placeholder="Describe your role, projects, and tech stack"
                        value={exp.internships}
                        onChange={(e) => handleNestedArrayChange(e, index, 'internships', 'experience')}
                    />
                    <button
                        type="button"
                        className="delete-button"
                        onClick={() => handleDelete(index, 'experience')}
                    >
                        Delete
                    </button>
                </div>
            ))}
            <button type="button" className="add-button" onClick={handleAddExperience}>
                Add Experience
            </button>

            {/* 🏆 Certificates */}
            <h2><i className="fas fa-award"></i> Certificates</h2>
            {formData.certificates.map((certificate, index) => (
                <div key={index} className="form-group">
                    <input
                        className="form-input"
                        type="text"
                        placeholder="Enter Certificate"
                        value={certificate}
                        onChange={(e) => handleArrayChange(e, index, 'certificates')}
                    />
                    <button
                        type="button"
                        className="delete-button"
                        onClick={() => handleDelete(index, 'certificates')}
                    >
                        Delete
                    </button>
                </div>
            ))}
            <button type="button" className="add-button" onClick={addCertificate}>
                Add Certificate
            </button>

            {/* 🌐 Languages */}
            <h2><i className="fas fa-globe-americas"></i> Languages</h2>
            {formData.languages.map((lang, index) => (
                <div key={index} className="form-group">
                    <input
                        className="form-input"
                        type="text"
                        placeholder="Enter Language"
                        value={lang}
                        onChange={(e) => handleArrayChange(e, index, 'languages')}
                    />
                    <button
                        type="button"
                        className="delete-button"
                        onClick={() => handleDelete(index, 'languages')}
                    >
                        Delete
                    </button>
                </div>
            ))}
            <button type="button" className="add-button" onClick={addLanguage}>
                Add Language
            </button>

            {/* 🚀 Submit */}
            <div style={{ textAlign: 'center', width: '100%', marginTop: '40px' }}>
                <button type="submit" className="submit-button">
                    Generate Resume
                </button>
            </div>
        </form>
    );
};

export default Form;

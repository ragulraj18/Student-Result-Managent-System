import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import '../css/About.css';

const About = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="page-container">
      <Navbar user={user} onLogout={handleLogout} />
      <div className="about-page-content">
        
        <div className="about-hero">
          <h1>About RRR University</h1>
          <p>Excellence in Education Since 1990</p>
        </div>

        <div className="college-gallery-section">
          <h2>Our Campus</h2>
          <div className="gallery-grid">
            <div className="gallery-item">
              <div className="gallery-image">
                <img src="/images/college 1.jpg" alt="College Building 1" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">College Building 1</div>
              </div>
            </div>
            <div className="gallery-item">
              <div className="gallery-image">
                <img src="/images/college 2.jpg" alt="College Building 2" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">College Building 2</div>
              </div>
            </div>
            <div className="gallery-item">
              <div className="gallery-image">
                <img src="/images/college 3.jpg" alt="College Building 3" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">College Building 3</div>
              </div>
            </div>
          </div>
        </div>

        <div className="department-section">
          <h2>Computer Science and Engineering Department</h2>
          <div className="dept-intro">
            <p>The CSE department provides cutting-edge education in software development, AI, data science, and emerging technologies with state-of-the-art facilities.</p>
          </div>
          <div className="dept-facilities">
            <div className="facility-card">
              <div className="facility-image">
                <img src="/images/computer class.jpg" alt="CSE Classroom" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">Computer Classroom</div>
              </div>
              <div className="facility-info">
                <h3>Smart Classrooms</h3>
                <p>Air-conditioned classrooms equipped with projectors, smart boards, and modern seating for 60 students.</p>
              </div>
            </div>
            <div className="facility-card">
              <div className="facility-image">
                <img src="/images/computer lab.jpg" alt="CSE Lab" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">Computer Lab</div>
              </div>
              <div className="facility-info">
                <h3>Computer Laboratories</h3>
                <p>Advanced labs with 100+ high-performance PCs, latest software, IDEs, and 24/7 access for students.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="department-section">
          <h2>Information Technology Department</h2>
          <div className="dept-intro">
            <p>The IT department focuses on networking, cybersecurity, cloud computing, and IT infrastructure with industry-standard labs.</p>
          </div>
          <div className="dept-facilities">
            <div className="facility-card">
              <div className="facility-image">
                <img src="/images/it class.jpg" alt="IT Classroom" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">IT Classroom</div>
              </div>
              <div className="facility-info">
                <h3>IT Classrooms</h3>
                <p>Modern classrooms with interactive learning aids and technology integration for effective knowledge transfer.</p>
              </div>
            </div>
            <div className="facility-card">
              <div className="facility-image">
                <img src="/images/it lab.jpg" alt="IT Lab" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">IT Lab</div>
              </div>
              <div className="facility-info">
                <h3>Networking & Security Labs</h3>
                <p>Specialized labs for networking, cybersecurity, and cloud computing with industry-standard equipment.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="department-section">
          <h2>Electronics and Communication Engineering Department</h2>
          <div className="dept-intro">
            <p>The ECE department offers education in electronics, communication systems, embedded systems, and VLSI design.</p>
          </div>
          <div className="dept-facilities">
            <div className="facility-card">
              <div className="facility-image">
                <img src="/images/electronics class.jpg" alt="ECE Classroom" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">Electronics Classroom</div>
              </div>
              <div className="facility-info">
                <h3>ECE Classrooms</h3>
                <p>Well-equipped classrooms with demonstration facilities for electronics and communication concepts.</p>
              </div>
            </div>
            <div className="facility-card">
              <div className="facility-image">
                <img src="/images/electronics lab.jpg" alt="ECE Lab" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">Electronics Lab</div>
              </div>
              <div className="facility-info">
                <h3>Electronics Laboratories</h3>
                <p>Advanced labs with oscilloscopes, signal generators, and testing equipment for practical learning.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="department-section">
          <h2>Electrical & Electronics Engineering Department</h2>
          <div className="dept-intro">
            <p>The EEE department specializes in power systems, electrical machines, control systems, and renewable energy.</p>
          </div>
          <div className="dept-facilities">
            <div className="facility-card">
              <div className="facility-image">
                <img src="/images/electrical class.jpg" alt="EEE Classroom" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">Electrical Classroom</div>
              </div>
              <div className="facility-info">
                <h3>EEE Classrooms</h3>
                <p>Spacious classrooms with modern teaching aids for electrical engineering concepts and applications.</p>
              </div>
            </div>
            <div className="facility-card">
              <div className="facility-image">
                <img src="/images/electrical lab.jpg" alt="EEE Lab" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">Electrical Lab</div>
              </div>
              <div className="facility-info">
                <h3>Electrical Laboratories</h3>
                <p>Comprehensive labs with power system equipment, machines, and control system apparatus.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="department-section">
          <h2>Mechanical Engineering Department</h2>
          <div className="dept-intro">
            <p>The Mechanical department covers thermodynamics, manufacturing, CAD/CAM, and automotive engineering.</p>
          </div>
          <div className="dept-facilities">
            <div className="facility-card">
              <div className="facility-image">
                <img src="/images/mechanical class.jpg" alt="Mechanical Classroom" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">Mechanical Classroom</div>
              </div>
              <div className="facility-info">
                <h3>Mechanical Classrooms</h3>
                <p>Classrooms equipped with CAD workstations and visualization tools for mechanical design.</p>
              </div>
            </div>
            <div className="facility-card">
              <div className="facility-image">
                <img src="/images/mechanical lab.jpg" alt="Mechanical Lab" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">Mechanical Lab</div>
              </div>
              <div className="facility-info">
                <h3>Mechanical Laboratories</h3>
                <p>Workshops with CNC machines, lathe machines, and testing equipment for hands-on experience.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="department-section">
          <h2>Civil Engineering Department</h2>
          <div className="dept-intro">
            <p>The Civil department focuses on structural engineering, construction management, and environmental engineering.</p>
          </div>
          <div className="dept-facilities">
            <div className="facility-card">
              <div className="facility-image">
                <img src="/images/civil class.jpg" alt="Civil Classroom" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">Civil Classroom</div>
              </div>
              <div className="facility-info">
                <h3>Civil Classrooms</h3>
                <p>Classrooms with drawing boards and design software for civil engineering projects.</p>
              </div>
            </div>
            <div className="facility-card">
              <div className="facility-image">
                <img src="/images/civil lab.jpg" alt="Civil Lab" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">Civil Lab</div>
              </div>
              <div className="facility-info">
                <h3>Civil Laboratories</h3>
                <p>Testing labs for concrete, soil, and materials with modern equipment and instruments.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grounds-section">
          <h2>Sports & Recreation Facilities</h2>
          <div className="gallery-grid">
            <div className="gallery-item">
              <div className="gallery-image">
                <img src="/images/ground 1.jpg" alt="Sports Ground 1" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">Sports Ground 1</div>
              </div>
            </div>
            <div className="gallery-item">
              <div className="gallery-image">
                <img src="/images/ground 2.jpg" alt="Sports Ground 2" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">Sports Ground 2</div>
              </div>
            </div>
            <div className="gallery-item">
              <div className="gallery-image">
                <img src="/images/ground3.jpg" alt="Sports Ground 3" onError={(e) => e.target.style.display = 'none'} />
                <div className="placeholder-text">Sports Ground 3</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;

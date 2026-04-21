'use client';

import { FaLinkedin, FaTwitter, FaGithub, FaDribbble } from 'react-icons/fa';
import ScrollReveal from './ScrollReveal';
import './TeamCard.css';

export default function TeamCard({ member, index = 0 }) {
  return (
    <ScrollReveal animation="fadeUp" delay={index * 0.1}>
      <div className="team-card">
        <div className="team-card-avatar">
          <div className="team-avatar-placeholder">
            <span>{member.name.split(' ').map((n) => n[0]).join('')}</span>
          </div>
          <div className="team-card-social">
            {member.social?.linkedin && (
              <a href={member.social.linkedin} className="team-social-link" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
            )}
            {member.social?.twitter && (
              <a href={member.social.twitter} className="team-social-link" aria-label="Twitter">
                <FaTwitter />
              </a>
            )}
            {member.social?.github && (
              <a href={member.social.github} className="team-social-link" aria-label="GitHub">
                <FaGithub />
              </a>
            )}
            {member.social?.dribbble && (
              <a href={member.social.dribbble} className="team-social-link" aria-label="Dribbble">
                <FaDribbble />
              </a>
            )}
          </div>
        </div>
        <div className="team-card-info">
          <h4 className="team-card-name">{member.name}</h4>
          <span className="team-card-role">{member.role}</span>
          <p className="team-card-bio">{member.bio}</p>
        </div>
      </div>
    </ScrollReveal>
  );
}
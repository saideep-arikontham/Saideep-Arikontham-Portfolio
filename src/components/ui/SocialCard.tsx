import React from 'react';
import './SocialCard.css';
import { Github, Linkedin } from 'lucide-react';
import { SiHuggingface } from 'react-icons/si';

const SocialCard = () => {
    return (
        <div className="social-card-wrapper">
            <div className="card">
                <img src="https://uiverse.io/astronaut.png" alt="" className="image" />
                <div className="heading flex flex-col items-center">
                    <span>Saideep Arikontham</span>
                    <span className="text-sm font-medium mt-2 opacity-90">saideepreddy99@gmail.com</span>
                </div>
                <div className="icons">
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-btn github">
                        <Github strokeWidth={1.5} />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-btn linkedin">
                        <Linkedin strokeWidth={1.5} />
                    </a>
                    <a href="https://huggingface.co" target="_blank" rel="noopener noreferrer" className="social-btn huggingface">
                        <SiHuggingface />
                    </a>
                </div>
            </div>
        </div>
    );
}

export default SocialCard;

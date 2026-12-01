import React from 'react';

// ponytail: entries without a public page (filed patent, paper under review) render as plain text
const ExternalLink = ({ href, children }) => (href
    ? <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
    : children);

const Recognition = ({ publications, awards, patents }) => (
    <div className="row">
        <div className="col-lg-6 mb-4">
            <h5 className="text-secondary mb-3">Publications</h5>
            {publications.map((pub, i) => (
                <div key={i} className="enterprise-card">
                    <div className="card-body">
                        <h6 className="text-accent mb-2"><ExternalLink href={pub.link}>{pub.title}</ExternalLink></h6>
                        <span className="card-date d-block mb-1">{pub.venue}</span>
                        <p className="text-secondary small mb-0">{pub.authors}</p>
                    </div>
                </div>
            ))}

            <h5 className="text-secondary mb-3 mt-4">Awards &amp; Competitions</h5>
            {awards.map((award, i) => (
                <div key={i} className="enterprise-card">
                    <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start flex-wrap">
                            <h6 className="text-accent mb-1">{award.title}</h6>
                            <span className="card-date">{award.date}</span>
                        </div>
                        <p className="mb-1">{award.event}</p>
                        <p className="text-secondary small mb-0">{award.detail}</p>
                    </div>
                </div>
            ))}
        </div>

        <div className="col-lg-6 mb-4">
            <h5 className="text-secondary mb-3">Patents</h5>
            <div className="enterprise-card">
                <div className="card-body">
                    <ul className="pl-3 mb-0">
                        {patents.map((patent) => (
                            <li key={patent.id} className="mb-2">
                                <ExternalLink href={patent.link}><strong>{patent.id}</strong></ExternalLink>
                                <span className="text-secondary">: {patent.title}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    </div>
);

export default Recognition;

import React from 'react';
import './index.css';

const treeData = {
  name: 'Resume-ATS',
  children: [
    { name: '_Export' },
    {
      name: 'directives',
      children: [
        { name: 'ats-html-to-pdf' },
        { name: 'karpathy-guidelines' },
        { name: 'resume-ats-optimizer' },
        { name: 'resume-bullet-writer' },
        { name: 'resume-formatter' },
        { name: 'resume-mega-workflow' },
        { name: 'resume-pdf-ats-checker' },
        { name: 'resume-section-builder' },
        { name: 'resume-tailor' },
        { name: 'web-resume-generator' },
      ],
    },
    {
      name: 'execution',
      children: [
        { name: '__pycache__' },
        { name: 'RESUME_WORKFLOW.md' },
        { name: 'generate_pdf.py', color: '#F4721E' },
        { name: 'verify_ats.py', color: '#F4721E' },
        { name: 'verify_pdf.py', color: '#F4721E' },
      ],
    },
    { name: 'AGENTS.md' },
  ],
};

const TreeNode = ({ node }: { node: any }) => {
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="tree-node-container">
      <div className="tree-node-content">
        <div 
          className="tree-node-box"
          style={{ color: node.color || '#e9d9ca' }}
        >
          {node.name}
        </div>
      </div>
      {hasChildren && (
        <div className="tree-node-children">
          {node.children.map((child: any, idx: number) => (
            <div className="tree-node-child-wrapper" key={idx}>
              <TreeNode node={child} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

function App() {
  return (
    <div className="presentation-container">
      <div className="tree-wrapper">
        <TreeNode node={treeData} />
      </div>
    </div>
  );
}

export default App;

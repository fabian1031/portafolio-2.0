import type { SkillGroup } from '../models';
import html5 from '../assets/icons/html5-original-wordmark.svg';
import css3 from '../assets/icons/css3-original.svg';
import js from '../assets/icons/javascript-original.svg';
import bootstrap from '../assets/icons/bootstrap-original.svg';
import java from '../assets/icons/java-original.svg';
import spring from '../assets/icons/spring-original.svg';
import python from '../assets/icons/python-original.svg';
import postgresql from '../assets/icons/postgresql-original.svg';
import git from '../assets/icons/git-original.svg';
import intellij from '../assets/icons/intellij-original.svg';
import vscode from '../assets/icons/vscode-original.svg';

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    label: 'Front-End',
    items: [
      { img: html5, alt: 'HTML5', label: 'HTML 5' },
      { img: css3, alt: 'CSS3', label: 'CSS 3' },
      { img: js, alt: 'JavaScript', label: 'JavaScript' },
      { img: bootstrap, alt: 'Bootstrap', label: 'Bootstrap' },
    ],
  },
  {
    id: 'backend',
    label: 'Back-End',
    items: [
      { img: java, alt: 'Java', label: 'Java' },
      { img: spring, alt: 'Spring', label: 'Spring' },
      { img: python, alt: 'Python', label: 'Python' },
      { img: postgresql, alt: 'PostgreSQL', label: 'PostgreSQL' },
    ],
  },
  {
    id: 'tools',
    label: 'Herramientas',
    items: [
      { img: git, alt: 'Git', label: 'Git' },
      { icon: 'github', alt: 'GitHub', label: 'GitHub' },
      { img: intellij, alt: 'IntelliJ', label: 'IntelliJ' },
      { img: vscode, alt: 'VS Code', label: 'VS Code' },
    ],
  },
];

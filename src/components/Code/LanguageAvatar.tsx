import React from 'react';
import { Avatar } from '@mui/material';

type KnownLanguage =
  | 'java'
  | 'python'
  | 'javascript'
  | 'typescript'
  | 'c'
  | 'c++'
  | 'cpp'
  | 'csharp'
  | 'go'
  | 'rust'
  | 'ruby'
  | 'php'
  | 'kotlin'
  | 'swift'
  | 'scala'
  | 'dart'
  | 'html'
  | 'css'
  | 'sql'
  | 'bash'
  | 'shell'
  | 'docker'
  | 'node'
  | 'nodejs'
  | 'vue'
  | 'react'
  | 'angular'
  | 'spring'
  | 'gradle'
  | 'maven'
  | 'linux'
  | 'ubuntu';

const DEVICON_MAP: Record<KnownLanguage, string> = {
  java: 'devicon-java-plain',
  python: 'devicon-python-plain',
  javascript: 'devicon-javascript-plain',
  typescript: 'devicon-typescript-plain',
  c: 'devicon-c-plain',
  'c++': 'devicon-cplusplus-plain',
  cpp: 'devicon-cplusplus-plain',
  csharp: 'devicon-csharp-plain',
  go: 'devicon-go-plain',
  rust: 'devicon-rust-plain',
  ruby: 'devicon-ruby-plain',
  php: 'devicon-php-plain',
  kotlin: 'devicon-kotlin-plain',
  swift: 'devicon-swift-plain',
  scala: 'devicon-scala-plain',
  dart: 'devicon-dart-plain',
  html: 'devicon-html5-plain',
  css: 'devicon-css3-plain',
  sql: 'devicon-mysql-plain',
  bash: 'devicon-bash-plain',
  shell: 'devicon-bash-plain',
  docker: 'devicon-docker-plain',
  node: 'devicon-nodejs-plain',
  nodejs: 'devicon-nodejs-plain',
  vue: 'devicon-vuejs-plain',
  react: 'devicon-react-original',
  angular: 'devicon-angularjs-plain',
  spring: 'devicon-spring-plain',
  gradle: 'devicon-gradle-plain',
  maven: 'devicon-apache-plain',
  linux: 'devicon-linux-plain',
  ubuntu: 'devicon-ubuntu-plain',
};

export interface LanguageAvatarProps {
  languageName?: string;
  size?: number;
  avatar?: boolean;
}

const LanguageAvatar: React.FC<LanguageAvatarProps> = ({
  languageName,
  size = 32,
  avatar = true,
}) => {
  if (!languageName) return null;

  const key = languageName.trim().toLowerCase() as KnownLanguage;
  const iconClass = DEVICON_MAP[key];

  const body = iconClass ? (
    <i
      className={`${iconClass} colored`}
      style={{
        fontSize: size * 0.65,
        color: 'inherit',
      }}
      title={languageName}
    />
  ) : (
    languageName.charAt(0).toUpperCase()
  );

  if (!avatar) {
    return <span style={{ color: 'inherit' }}>{body}</span>;
  }

  return (
    <Avatar
      sx={{
        color: 'inherit',
        width: size,
        height: size,
        fontSize: size / 2.3,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {body}
    </Avatar>
  );
};

export default LanguageAvatar;

// Declaración para que TypeScript 7 acepte los imports de efecto secundario de
// hojas de estilo (import "./X.css"). No genera nada en dist.
declare module '*.css';

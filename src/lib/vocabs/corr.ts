import { DataFactory } from 'n3';

const { namedNode } = DataFactory;

const NS = 'https://w3id.org/taro/correspondence#';

export const CORR = Object.freeze({
	NS,

	// Classes
	Element: namedNode(`${NS}Element`),
	ZodiacSign: namedNode(`${NS}ZodiacSign`),
	CelestialBody: namedNode(`${NS}CelestialBody`),
	HebrewLetter: namedNode(`${NS}HebrewLetter`),

	// Properties
	correspondsToElement: namedNode(`${NS}correspondsToElement`),
	correspondsToZodiacSign: namedNode(`${NS}correspondsToZodiacSign`),
	correspondsToCelestialBody: namedNode(`${NS}correspondsToCelestialBody`),
	correspondsToHebrewLetter: namedNode(`${NS}correspondsToHebrewLetter`)
});

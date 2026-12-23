import { DataFactory } from 'n3';

const { namedNode } = DataFactory;

const NS = 'http://www.w3.org/2000/01/rdf-schema#';

export const RDFS = Object.freeze({
	NS,

	// Classes
	Resource: namedNode(`${NS}Resource`),
	Class: namedNode(`${NS}Class`),
	Literal: namedNode(`${NS}Literal`),
	Datatype: namedNode(`${NS}Datatype`),
	Container: namedNode(`${NS}Container`),
	ContainerMembershipProperty: namedNode(`${NS}ContainerMembershipProperty`),

	// Properties
	label: namedNode(`${NS}label`),
	comment: namedNode(`${NS}comment`),
	seeAlso: namedNode(`${NS}seeAlso`),
	isDefinedBy: namedNode(`${NS}isDefinedBy`),
	subClassOf: namedNode(`${NS}subClassOf`),
	subPropertyOf: namedNode(`${NS}subPropertyOf`),
	domain: namedNode(`${NS}domain`),
	range: namedNode(`${NS}range`)
});

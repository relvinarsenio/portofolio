#import "@preview/gloat:0.1.0": cv, edu, exp, skills

#let data = json("../../../.svelte-kit/cv-data.json")
#let reference = (
	name: "Rahmalia Syahputri, S.Kom., M.Eng.Sc.",
	role: "Dosen Senior di Program Studi Teknik Informatika, Institut Informatika dan Bisnis Darmajaya.",
	email: "rahmalia@darmajaya.ac.id",
	phone: "+6281369419700",
)

#set text(font: "Arimo", lang: "id")

#show: cv.with(
	author: data.author,
	contacts: (
		[#link("mailto:" + data.email)[#data.email]],
		[#link("tel:" + data.phone)[#data.phone]],
		[#link("https://portofolio.lan.my.id")[portofolio.lan.my.id]],
		[#link(data.github)[#data.github.replace("https://", "")]],
		[#link(data.linkedin)[#data.linkedin.replace("https://", "")]],
		[#data.location],
	),
)

#set text(lang: "id")
#show heading: it => block(width: 100%, above: 1.2em, below: 0.4em)[
	#text(size: 14pt, weight: "bold", it.body)
	#v(-0.8em)
	#line(length: 100%, stroke: 0.8pt)
]

= TENTANG SAYA

#text(data.summary.join(" "))

= PENDIDIKAN

#for education in data.education [
	#edu(
		institution: education.institution,
		location: education.location,
		degrees: ([#education.degree],),
		date: education.date,
		details: [
			#if education.gpa != "" [
				#strong("IPK: " + education.gpa)
				#for publication in data.publications [
					#v(0.3em)
					#block[
						#strong("Publikasi — " + publication.journal + " (" + publication.accreditation + ", " + publication.published + ")")
						#linebreak()
						#publication.title
						#linebreak()
						#link("https://doi.org/" + publication.doi)[DOI: #publication.doi]
					]
				]
			]
		],
	)
]

= PENGALAMAN PROJECT

#for project in data.projects [
	#block(breakable: false)[
		#exp(
			role: project.role,
			org: project.title,
			start: project.start,
			end: project.end,
			details: list(..project.highlights.map(highlight => [#highlight])),
		)
	]
]
= SERTIFIKASI

#list(spacing: 1em, ..data.certificates.map(certificate => [
	#block(breakable: false)[
		#grid(
			columns: (1fr, auto),
			column-gutter: 1em,
			[#strong(certificate.title)],
			[#align(right)[#certificate.issuer (#certificate.date)]],
		)
	]
]))

= KEAHLIAN TEKNIS

#skills(data.skills.map(group => (group.title, group.tools)))

= REFERENSI

#block[
	#strong(reference.name)
	#linebreak()
	#reference.role
	#linebreak()
	Email: #link("mailto:" + reference.email)[#text(reference.email)] | Telp: #link("tel:" + reference.phone)[#text(reference.phone)]
]
---
sectionNumbering:
  enabled: true
  maxLevel: 1
  start: [1]
math: latexmath
---

# Building Abstractions with Procedures {#1-building-abstractions-with-procedures}

<tp-toc position="end" expand-all></tp-toc>

[Original PDF · page 29](original/sicp.pdf#page=29)

> The acts of the mind, wherein it exerts its power over simple ideas, are chiefly these three: 1. Combining several simple ideas into one compound one, and thus all complex ideas are made. 2. The second is bringing two ideas, whether simple or complex, together, and setting them by one another so as to take a view of them at once, without uniting them into one, by which it gets all its ideas of relations. 3. The third is separating them from all other ideas that accompany them in their real existence: this is called abstraction, and thus all its general ideas are made.
> —:tp-ref:{href="!sicp-index-c35c92c007e67922" silent id="index-occ-0003"} John Locke, An Essay Concerning Human Understanding, 1690

We are about to study the idea of a *computational process*.:tp-ref:{href="!sicp-index-91728126d949b066" silent id="index-occ-0004"}:tp-ref:{href="!sicp-index-2edbf9f371bef4ba" silent id="index-occ-0005"} Computational processes are abstract beings that inhabit computers. As they evolve, processes manipulate other abstract things called *data*.:tp-ref:{href="!sicp-index-0bb0bfa71b01a039" silent id="index-occ-0006"} The evolution of a process is directed by a pattern of rules called a:tp-ref:{href="!sicp-index-b0750ac040fba850" silent id="index-occ-0007"} *program*. People create programs to direct processes. In effect, we conjure the spirits of the computer with our spells.

A computational process is indeed much like a sorcerer's idea of a spirit. It cannot be seen or touched. It is not composed of matter at all. However, it is very real. It can perform intellectual work. It can answer questions. It can affect the world by disbursing money at a bank or by controlling a robot arm in a factory. The programs we use to conjure processes are like a sorcerer's spells. They are carefully composed from symbolic expressions in arcane and esoteric *programming languages*:tp-ref:{href="!sicp-index-414540259de3151b" silent id="index-occ-0008"} that prescribe the tasks we want our processes to perform.

A computational process, in a correctly working computer, executes programs precisely and accurately. Thus, like the sorcerer's apprentice, novice programmers must learn to understand and to anticipate the consequences of their conjuring. Even small errors (usually called:tp-ref:{href="!sicp-index-2932bf4a5d9a5047" silent id="index-occ-0009"} *bugs* or:tp-ref:{href="!sicp-index-eb2607614da00a77" silent id="index-occ-0010"} *glitches*) in programs can have complex and unanticipated consequences.

Fortunately, learning to program is considerably less dangerous than learning sorcery, because the spirits we deal with are conveniently contained in a secure way. Real-world programming, however, requires care, expertise, and wisdom. A small bug in a computer-aided design program, for example, can lead to the catastrophic collapse of an airplane or a dam or the self-destruction of an industrial robot.

Master software engineers have the ability to organize programs so that they can be reasonably sure that the resulting processes will perform the tasks intended. They can visualize the behavior of their systems in advance. They know how to structure programs so that unanticipated problems do not lead to catastrophic consequences, and when problems do arise, they can:tp-ref:{href="!sicp-index-419c8d184a90f8fb" silent id="index-occ-0011"} *debug* their programs. Well-designed computational systems, like well-designed automobiles or nuclear reactors, are designed in a modular manner, so that the parts can be constructed, replaced, and debugged separately.

#### Programming in Lisp {.unnumbered}

We need an appropriate language for describing processes, and we will use for this purpose the programming language Lisp. Just as our everyday thoughts are usually expressed in our natural language (such as English, Swedish, or German), and descriptions of quantitative phenomena are expressed with mathematical notations, our procedural thoughts will be expressed in Lisp.:tp-ref:{href="!sicp-index-16c0cabcc0ac8dba" silent id="index-occ-0012"} Lisp was invented in the late 1950s as a formalism for reasoning about the use of certain kinds of logical expressions, called *recursion equations*, as a model for computation. The language was conceived by:tp-ref:{href="!sicp-index-e281e606e2069346" silent id="index-occ-0013"} John McCarthy and is based on his paper "Recursive Functions of Symbolic Expressions and Their Computation by Machine" (:tp-ref:{href="@MCC60" label="McCarthy 1960"}).

Despite its inception as a mathematical formalism, Lisp is a practical programming language. A Lisp *interpreter* is a machine that carries out processes described in the Lisp language. The first Lisp interpreter was implemented by:tp-ref:{href="!sicp-index-e281e606e2069346" silent id="index-occ-0014"} McCarthy with the help of colleagues and students in the Artificial Intelligence Group of the:tp-ref:{href="!sicp-index-32f13dc95133a159" silent id="index-occ-0015"} MIT Research Laboratory of Electronics and in the MIT Computation Center.:tp-ref:{href="^1-1"} Lisp, whose name is an acronym for:tp-ref:{href="!sicp-index-6e948d57f078f0bf" silent id="index-occ-0017"} LISt Processing, was designed to provide symbol-manipulating capabilities for attacking programming problems such as the symbolic differentiation and integration of algebraic expressions. It included for this purpose new data objects known as atoms and lists, which most strikingly set it apart from all other languages of the period.

Lisp was not the product of a concerted design effort. Instead, it evolved informally in an experimental manner in response to users' needs and to pragmatic implementation considerations. Lisp's informal evolution has continued through the years, and the community of Lisp users has traditionally resisted attempts to promulgate any "official" definition of the language. This evolution, together with the flexibility and elegance of the initial conception, has enabled Lisp, which is the second oldest language in widespread use today (only:tp-ref:{href="!sicp-index-54bf34f1f3abc663" silent id="index-occ-0018"} Fortran is older), to continually adapt to encompass the most modern ideas about program design. Thus, Lisp is by now a family of dialects, which, while sharing most of the original features, may differ from one another in significant ways. The dialect of Lisp used in this book is called:tp-ref:{href="!sicp-index-23d392b91288cef9" silent id="index-occ-0019"}:tp-ref:{href="!sicp-index-e8bf10679c1a45a0" silent id="index-occ-0020"} Scheme.:tp-ref:{href="^1-2"}

Because of its experimental character and its emphasis on symbol manipulation,:tp-ref:{href="!sicp-index-10e29cf46894451a" silent id="index-occ-0046"}:tp-ref:{href="!sicp-index-ab0822075eb58978" silent id="index-occ-0047"}:tp-ref:{href="!sicp-index-826cbd3310d0fc32" silent id="index-occ-0048"} Lisp was at first very inefficient for numerical computations, at least in comparison with Fortran. Over the years, however, Lisp compilers have been developed that translate programs into machine code that can perform numerical computations reasonably efficiently. And for special applications, Lisp has been used with great effectiveness.:tp-ref:{href="^1-3"} Although Lisp has not yet overcome its old reputation as hopelessly inefficient, Lisp is now used in many applications where efficiency is not the central concern.:tp-ref:{href="!sicp-index-16c0cabcc0ac8dba" silent id="index-occ-0054"} For example, Lisp has become a language of choice for operating-system shell languages and for extension languages for editors and computer-aided design systems.

If Lisp is not a mainstream language, why are we using it as the framework for our discussion of programming? Because the language possesses:tp-ref:{href="!sicp-index-ced29182c5675fd0" silent id="index-occ-0055"} unique features that make it an excellent medium for studying important programming constructs and data structures and for relating them to the linguistic features that support them. The most significant of these features is the fact that Lisp descriptions of processes, called:tp-ref:{href="!sicp-index-fa298470d7055223" silent id="index-occ-0056"}:tp-ref:{href="!sicp-index-f3b334944d4b953a" silent id="index-occ-0057"} *procedures*, can themselves be represented and manipulated as Lisp data. The importance of this is that there are powerful program-design techniques that rely on the ability to blur the traditional distinction between "passive" data and "active" processes. As we shall discover, Lisp's flexibility in handling procedures as data makes it one of the most convenient languages in existence for exploring these techniques. The ability to represent procedures as data also makes Lisp an excellent language for writing programs that must manipulate other programs as data, such as the interpreters and compilers that support computer languages. Above and beyond these considerations, programming in Lisp is great fun.

::::: tp-note {ref="1-1" number="1" id="note-1-1"}
The *Lisp 1 Programmer's Manual* appeared in 1960, and the *Lisp 1.5 Programmer's Manual*:tp-ref:{href="!sicp-index-e281e606e2069346" silent id="index-occ-0016"} (:tp-ref:{href="@MCC65" label="McCarthy 1965"}) was published in 1962. The early history of Lisp is described in :tp-ref:{href="@MCC78" label="McCarthy 1978"}.
:::::

::::: tp-note {ref="1-2" number="2" id="note-1-2"}
The two dialects in which most major Lisp programs of the 1970s were written are:tp-ref:{href="!sicp-index-53c5e0c0d377e3a2" silent id="index-occ-0021"}:tp-ref:{href="!sicp-index-d2e1598244a2429d" silent id="index-occ-0022"}  MacLisp:tp-ref:{href="!sicp-index-fa447229537b2c07" silent id="index-occ-0023"}  (:tp-ref:{href="@MOO78" label="Moon 1978"};:tp-ref:{href="!sicp-index-7cbab1cc550363ac" silent id="index-occ-0024"} :tp-ref:{href="@PIT83" label="Pitman 1983"}), developed at the:tp-ref:{href="!sicp-index-e733dbc775de2bde" silent id="index-occ-0025"}  MIT Project MAC, and:tp-ref:{href="!sicp-index-efc781e90b6d3db6" silent id="index-occ-0026"}:tp-ref:{href="!sicp-index-dc98a6c3e32b4d22" silent id="index-occ-0027"}  Interlisp:tp-ref:{href="!sicp-index-683243a04b8e7108" silent id="index-occ-0028"}  (:tp-ref:{href="@TEI74" label="Teitelman 1974"}), developed at:tp-ref:{href="!sicp-index-4ef7795f2c5e7703" silent id="index-occ-0029"}  Bolt Beranek and Newman Inc. and the:tp-ref:{href="!sicp-index-8493ef64ba237b1a" silent id="index-occ-0030"}  Xerox Palo Alto Research Center.:tp-ref:{href="!sicp-index-a91bc06bd95082db" silent id="index-occ-0031"}:tp-ref:{href="!sicp-index-06c0b4cb5975f6e0" silent id="index-occ-0032"}  Portable Standard Lisp:tp-ref:{href="!sicp-index-bb604be484de7298" silent id="index-occ-0033"}  (:tp-ref:{href="@HEA69" label="Hearn 1969"};:tp-ref:{href="!sicp-index-06ef68cde5f3c1bb" silent id="index-occ-0034"} :tp-ref:{href="@GRI81" label="Griss 1981"}) was a Lisp dialect designed to be easily portable between different machines. MacLisp spawned a number of subdialects, such as:tp-ref:{href="!sicp-index-d8233e511fb91785" silent id="index-occ-0035"}:tp-ref:{href="!sicp-index-6c552b9e853fbe71" silent id="index-occ-0036"}  Franz Lisp, which was developed at the:tp-ref:{href="!sicp-index-df366d7e6b4df2e3" silent id="index-occ-0037"}  University of California at Berkeley, and:tp-ref:{href="!sicp-index-4dc6f1ee889851d4" silent id="index-occ-0038"}:tp-ref:{href="!sicp-index-dfc2a8f507d47b89" silent id="index-occ-0039"}  Zetalisp (:tp-ref:{href="@MOO81" label="Moon 1981"}), which was based on a special-purpose processor designed at the:tp-ref:{href="!sicp-index-4f5ccde10bb039df" silent id="index-occ-0040"}  MIT Artificial Intelligence Laboratory to run Lisp very efficiently. The Lisp dialect used in this book, called:tp-ref:{href="!sicp-index-1a9caa2c838b51f6" silent id="index-occ-0041"}  Scheme (:tp-ref:{href="@STE75" label="Steele 1975"}), was invented in 1975 by:tp-ref:{href="!sicp-index-351ac48a9bf3b1fa" silent id="index-occ-0042"}:tp-ref:{href="!sicp-index-98c603ba5521f171" silent id="index-occ-0043"}  Guy Lewis Steele Jr. and Gerald Jay Sussman of the MIT Artificial Intelligence Laboratory and later reimplemented for instructional use at MIT. Scheme became an IEEE standard in 1990 (:tp-ref:{href="@IEE90" label="IEEE 1990"}). The:tp-ref:{href="!sicp-index-868fe2dc8d007092" silent id="index-occ-0044"}:tp-ref:{href="!sicp-index-4a90987e90ceeb8c" silent id="index-occ-0045"}  Common Lisp dialect (:tp-ref:{href="@STE82" label="Steele 1982"}, :tp-ref:{href="@STE90" label="Steele 1990"}) was developed by the Lisp community to combine features from the earlier Lisp dialects to make an industrial standard for Lisp. Common Lisp became an ANSI standard in 1994 (:tp-ref:{href="@ANS94" label="ANSI 1994"}).
:::::

::::: tp-note {ref="1-3" number="3" id="note-1-3"}
One such special application was a breakthrough computation of scientific importance—an integration of the motion of the:tp-ref:{href="!sicp-index-6e6bfb79ff5bb2ce" silent id="index-occ-0049"}:tp-ref:{href="!sicp-index-ca4277c440246409" silent id="index-occ-0050"}  Solar System that extended previous results by nearly two orders of magnitude, and demonstrated that the dynamics of the Solar System is chaotic. This computation was made possible by new integration algorithms, a special-purpose compiler, and a special-purpose computer all implemented with the aid of software tools written in Lisp:tp-ref:{href="!sicp-index-81d5b64ffc625a38" silent id="index-occ-0051"}  (:tp-ref:{href="@ABE92" label="Abelson et al. 1992"};:tp-ref:{href="!sicp-index-98c603ba5521f171" silent id="index-occ-0052"}:tp-ref:{href="!sicp-index-5d5676241f5277b4" silent id="index-occ-0053"} :tp-ref:{href="@SUS92" label="Sussman and Wisdom 1992"}).
:::::



::: tp-index {ref="sicp-index-c35c92c007e67922" title="Locke, John" sort-key="Locke, John"}
:::

::: tp-index {ref="sicp-index-91728126d949b066" title="process" sort-key="process"}
:::

::: tp-index {ref="sicp-index-2edbf9f371bef4ba" title="computational process" sort-key="computational process" see-also='[{"ref":"sicp-index-91728126d949b066","label":"process"}]'}
:::

::: tp-index {ref="sicp-index-0bb0bfa71b01a039" title="data" sort-key="data"}
:::

::: tp-index {ref="sicp-index-b0750ac040fba850" title="program" sort-key="program"}
:::

::: tp-index {ref="sicp-index-414540259de3151b" title="programming language" sort-key="programming language"}
:::

::: tp-index {ref="sicp-index-2932bf4a5d9a5047" title="bug" sort-key="bug"}
:::

::: tp-index {ref="sicp-index-eb2607614da00a77" title="glitch" sort-key="glitch"}
:::

::: tp-index {ref="sicp-index-419c8d184a90f8fb" title="debug" sort-key="debug"}
:::

::: tp-index {ref="sicp-index-16c0cabcc0ac8dba" title="history of" sort-key="history of" parent="sicp-index-189978f242316d45"}
:::

::: tp-index {ref="sicp-index-189978f242316d45" title="Lisp" sort-key="Lisp" see-also='[{"ref":"sicp-index-23d392b91288cef9","label":"Scheme"}]'}
:::

::: tp-index {ref="sicp-index-e281e606e2069346" title="McCarthy, John" sort-key="McCarthy, John"}
:::

::: tp-index {ref="sicp-index-32f13dc95133a159" title="Research Laboratory of Electronics" sort-key="Research Laboratory of Electronics" parent="sicp-index-24843607822ab72d"}
:::

::: tp-index {ref="sicp-index-24843607822ab72d" title="MIT" sort-key="MIT"}
:::

::: tp-index {ref="sicp-index-6e948d57f078f0bf" title="acronym for LISt Processing" sort-key="acronym for LISt Processing" parent="sicp-index-189978f242316d45"}
:::

::: tp-index {ref="sicp-index-54bf34f1f3abc663" title="Fortran" sort-key="Fortran"}
:::

::: tp-index {ref="sicp-index-23d392b91288cef9" title="Scheme" sort-key="Scheme"}
:::

::: tp-index {ref="sicp-index-e8bf10679c1a45a0" title="Scheme" sort-key="Scheme" parent="sicp-index-2158d46577fa1ff8"}
:::

::: tp-index {ref="sicp-index-2158d46577fa1ff8" title="Lisp dialects" sort-key="Lisp dialects"}
:::

::: tp-index {ref="sicp-index-53c5e0c0d377e3a2" title="MacLisp" sort-key="MacLisp"}
:::

::: tp-index {ref="sicp-index-d2e1598244a2429d" title="MacLisp" sort-key="MacLisp" parent="sicp-index-2158d46577fa1ff8"}
:::

::: tp-index {ref="sicp-index-fa447229537b2c07" title="Moon, David A." sort-key="Moon, David A."}
:::

::: tp-index {ref="sicp-index-7cbab1cc550363ac" title="Pitman, Kent M." sort-key="Pitman, Kent M."}
:::

::: tp-index {ref="sicp-index-e733dbc775de2bde" title="Project MAC" sort-key="Project MAC" parent="sicp-index-24843607822ab72d"}
:::

::: tp-index {ref="sicp-index-efc781e90b6d3db6" title="Interlisp" sort-key="Interlisp"}
:::

::: tp-index {ref="sicp-index-dc98a6c3e32b4d22" title="Interlisp" sort-key="Interlisp" parent="sicp-index-2158d46577fa1ff8"}
:::

::: tp-index {ref="sicp-index-683243a04b8e7108" title="Teitelman, Warren" sort-key="Teitelman, Warren"}
:::

::: tp-index {ref="sicp-index-4ef7795f2c5e7703" title="Bolt Beranek and Newman Inc." sort-key="Bolt Beranek and Newman Inc."}
:::

::: tp-index {ref="sicp-index-8493ef64ba237b1a" title="Xerox Palo Alto Research Center" sort-key="Xerox Palo Alto Research Center"}
:::

::: tp-index {ref="sicp-index-a91bc06bd95082db" title="Portable Standard Lisp" sort-key="Portable Standard Lisp"}
:::

::: tp-index {ref="sicp-index-06c0b4cb5975f6e0" title="Portable Standard Lisp" sort-key="Portable Standard Lisp" parent="sicp-index-2158d46577fa1ff8"}
:::

::: tp-index {ref="sicp-index-bb604be484de7298" title="Hearn, Anthony C." sort-key="Hearn, Anthony C."}
:::

::: tp-index {ref="sicp-index-06ef68cde5f3c1bb" title="Griss, Martin Lewis" sort-key="Griss, Martin Lewis"}
:::

::: tp-index {ref="sicp-index-d8233e511fb91785" title="Franz Lisp" sort-key="Franz Lisp"}
:::

::: tp-index {ref="sicp-index-6c552b9e853fbe71" title="Franz Lisp" sort-key="Franz Lisp" parent="sicp-index-2158d46577fa1ff8"}
:::

::: tp-index {ref="sicp-index-df366d7e6b4df2e3" title="University of California at Berkeley" sort-key="University of California at Berkeley"}
:::

::: tp-index {ref="sicp-index-4dc6f1ee889851d4" title="Zetalisp" sort-key="Zetalisp"}
:::

::: tp-index {ref="sicp-index-dfc2a8f507d47b89" title="Zetalisp" sort-key="Zetalisp" parent="sicp-index-2158d46577fa1ff8"}
:::

::: tp-index {ref="sicp-index-4f5ccde10bb039df" title="Artificial Intelligence Laboratory" sort-key="Artificial Intelligence Laboratory" parent="sicp-index-24843607822ab72d"}
:::

::: tp-index {ref="sicp-index-1a9caa2c838b51f6" title="history of" sort-key="history of" parent="sicp-index-23d392b91288cef9"}
:::

::: tp-index {ref="sicp-index-351ac48a9bf3b1fa" title="Steele, Guy Lewis Jr." sort-key="Steele, Guy Lewis Jr."}
:::

::: tp-index {ref="sicp-index-98c603ba5521f171" title="Sussman, Gerald Jay" sort-key="Sussman, Gerald Jay"}
:::

::: tp-index {ref="sicp-index-868fe2dc8d007092" title="Common Lisp" sort-key="Common Lisp"}
:::

::: tp-index {ref="sicp-index-4a90987e90ceeb8c" title="Common Lisp" sort-key="Common Lisp" parent="sicp-index-2158d46577fa1ff8"}
:::

::: tp-index {ref="sicp-index-10e29cf46894451a" title="Fortran vs." sort-key="Fortran vs." parent="sicp-index-189978f242316d45"}
:::

::: tp-index {ref="sicp-index-ab0822075eb58978" title="efficiency of" sort-key="efficiency of" parent="sicp-index-189978f242316d45"}
:::

::: tp-index {ref="sicp-index-826cbd3310d0fc32" title="of Lisp" sort-key="of Lisp" parent="sicp-index-2815eedcf11e2237"}
:::

::: tp-index {ref="sicp-index-2815eedcf11e2237" title="efficiency" sort-key="efficiency" see-also='[{"ref":"sicp-index-5cd78eed86fb1159","label":"order of growth"}]'}
:::

::: tp-index {ref="sicp-index-6e6bfb79ff5bb2ce" title="Solar System's chaotic dynamics" sort-key="Solar System's chaotic dynamics"}
:::

::: tp-index {ref="sicp-index-ca4277c440246409" title="chaos in the Solar System" sort-key="chaos in the Solar System"}
:::

::: tp-index {ref="sicp-index-81d5b64ffc625a38" title="Abelson, Harold" sort-key="Abelson, Harold"}
:::

::: tp-index {ref="sicp-index-5d5676241f5277b4" title="Wisdom, Jack" sort-key="Wisdom, Jack"}
:::

::: tp-index {ref="sicp-index-ced29182c5675fd0" title="unique features of" sort-key="unique features of" parent="sicp-index-189978f242316d45"}
:::

::: tp-index {ref="sicp-index-fa298470d7055223" title="procedure" sort-key="procedure"}
:::

::: tp-index {ref="sicp-index-f3b334944d4b953a" title="as data" sort-key="data" parent="sicp-index-fa298470d7055223"}
:::

## Notes on this page {.unnumbered}

::: tp-listof {selector="tp-note"}
:::


## References on this page {.unnumbered}

::: tp-biblio {ref="MCC60" label="McCarthy 1960" id="bib-mcc60"}
McCarthy, John. 1960. Recursive functions of symbolic expressions and their computation by machine. *Communications of the ACM* 3(4):184-195.
:::

::: tp-biblio {ref="MCC65" label="McCarthy 1965" id="bib-mcc65"}
McCarthy, John, P. W. Abrahams, D. J. Edwards, T. P. Hart, and M. I. Levin. 1965. *Lisp 1.5 Programmer's Manual.* 2nd edition. Cambridge, MA: MIT Press.
:::

::: tp-biblio {ref="MCC78" label="McCarthy 1978" id="bib-mcc78"}
McCarthy, John. 1978. The history of Lisp. In *Proceedings of the ACM SIGPLAN Conference on the History of Programming Languages.*
:::

::: tp-biblio {ref="MOO78" label="Moon 1978" id="bib-moo78"}
Moon, David. 1978. MacLisp reference manual, Version 0. Technical report, MIT Laboratory for Computer Science.
:::

::: tp-biblio {ref="PIT83" label="Pitman 1983" id="bib-pit83"}
Pitman, Kent. 1983. The revised MacLisp Manual (Saturday evening edition). Technical report 295, MIT Laboratory for Computer Science.
:::

::: tp-biblio {ref="TEI74" label="Teitelman 1974" id="bib-tei74"}
Teitelman, Warren. 1974. Interlisp reference manual. Technical report, Xerox Palo Alto Research Center.
:::

::: tp-biblio {ref="HEA69" label="Hearn 1969" id="bib-hea69"}
Hearn, Anthony C. 1969. Standard Lisp. Technical report AIM-90, Artificial Intelligence Project, Stanford University.
:::

::: tp-biblio {ref="GRI81" label="Griss 1981" id="bib-gri81"}
Griss, Martin L. 1981. Portable Standard Lisp, a brief overview. Utah Symbolic Computation Group Operating Note 58, University of Utah.
:::

::: tp-biblio {ref="MOO81" label="Moon 1981" id="bib-moo81"}
Moon, David, and Daniel Weinreb. 1981. Lisp machine manual. Technical report, MIT Artificial Intelligence Laboratory.
:::

::: tp-biblio {ref="STE75" label="Steele 1975" id="bib-ste75"}
Steele, Guy Lewis, Jr., and Gerald Jay Sussman. 1975. Scheme: An interpreter for the extended lambda calculus. Memo 349, MIT Artificial Intelligence Laboratory.
:::

::: tp-biblio {ref="IEE90" label="IEEE Std 1178-1990" id="bib-iee90"}
IEEE Std 1178-1990. 1990. *IEEE Standard for the Scheme Programming Language.*
:::

::: tp-biblio {ref="STE82" label="Steele 1982" id="bib-ste82"}
Steele, Guy Lewis, Jr. 1982. An overview of Common Lisp. In *Proceedings of the ACM Symposium on Lisp and Functional Programming*, pp. 98–107.
:::

::: tp-biblio {ref="STE90" label="Steele 1990" id="bib-ste90"}
Steele, Guy Lewis, Jr. 1990. *Common Lisp: The Language*. 2nd edition. Digital Press.
:::

::: tp-biblio {ref="ANS94" label="ANSI X3.226-1994" id="bib-ans94"}
ANSI X3.226-1994. *American National Standard for Information Systems—Programming Language—Common Lisp.*
:::

::: tp-biblio {ref="ABE92" label="Abelson 1992" id="bib-abe92"}
Abelson, Harold, Andrew Berlin, Jacob Katzenelson, William McAllister, Guillermo Rozas, Gerald Jay Sussman, and Jack Wisdom. 1992. The Supercomputer Toolkit: A general framework for special-purpose computing. *International Journal of High-Speed Electronics* 3(3):337–361.
:::

::: tp-biblio {ref="SUS92" label="Sussman 1992" id="bib-sus92"}
Sussman, Gerald Jay, and Jack Wisdom. 1992. Chaotic evolution of the solar system. *Science* 257:256–262.
:::

::: tp-listof {selector="tp-biblio"}
:::

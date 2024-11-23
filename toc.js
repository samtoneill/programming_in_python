// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item affix "><a href="programming_in_python.html">Programming in Python</a></li><li class="chapter-item affix "><a href="running_code.html">Executing Code and Completing Exercises</a></li><li class="chapter-item affix "><a href="introduction.html">Introduction</a></li><li class="chapter-item "><a href="unit_1/unit_1.html"><strong aria-hidden="true">1.</strong> Unit 1 - Getting Started</a><a class="toggle"><div>❱</div></a></li><li><ol class="section"><li class="chapter-item "><a href="unit_1/hello_world.html"><strong aria-hidden="true">1.1.</strong> Hello World</a></li><li class="chapter-item "><a href="unit_1/comments.html"><strong aria-hidden="true">1.2.</strong> Comments</a></li><li class="chapter-item "><a href="unit_1/objects_types.html"><strong aria-hidden="true">1.3.</strong> Objects, Types, Operators and Expressions</a></li><li class="chapter-item "><a href="unit_1/basic_exceptions.html"><strong aria-hidden="true">1.4.</strong> Basic Exceptions</a></li><li class="chapter-item "><a href="unit_1/indentation_white_space_and_blank_lines.html"><strong aria-hidden="true">1.5.</strong> Indentation, WhiteSpace and Blank Lines</a></li><li class="chapter-item "><a href="unit_1/hello_user.html"><strong aria-hidden="true">1.6.</strong> Hello User</a></li><li class="chapter-item "><a href="unit_1/simple_IO.html"><strong aria-hidden="true">1.7.</strong> Simple IO</a></li></ol></li><li class="chapter-item "><a href="unit_2/unit_2.html"><strong aria-hidden="true">2.</strong> Unit 2 - The Basics Elements of Python</a><a class="toggle"><div>❱</div></a></li><li><ol class="section"><li class="chapter-item "><a href="unit_2/variables_and_assignment.html"><strong aria-hidden="true">2.1.</strong> Variables and Assignment</a></li><li class="chapter-item "><a href="unit_2/statements_vs_expressions.html"><strong aria-hidden="true">2.2.</strong> Statements vs Expressions</a></li><li class="chapter-item "><a href="unit_2/numbers.html"><strong aria-hidden="true">2.3.</strong> Numbers</a></li><li class="chapter-item "><a href="unit_2/strings.html"><strong aria-hidden="true">2.4.</strong> Strings</a></li><li class="chapter-item "><a href="unit_2/casting.html"><strong aria-hidden="true">2.5.</strong> Casting</a></li><li class="chapter-item "><a href="unit_2/the_whats_my_age_again_in_hours_program.html"><strong aria-hidden="true">2.6.</strong> The What&#39;s My Age Again (in Hours) Program</a></li><li class="chapter-item "><a href="unit_2/string_methods.html"><strong aria-hidden="true">2.7.</strong> String Methods</a></li><li class="chapter-item "><a href="unit_2/string_indexing_and_slicing.html"><strong aria-hidden="true">2.8.</strong> String Indexing and Slicing</a></li></ol></li><li class="chapter-item "><a href="unit_3/unit_3.html"><strong aria-hidden="true">3.</strong> Unit 3 - Branching and Decisions</a><a class="toggle"><div>❱</div></a></li><li><ol class="section"><li class="chapter-item "><a href="unit_3/if_..._else_statement.html"><strong aria-hidden="true">3.1.</strong> If ... Else Statement</a></li><li class="chapter-item "><a href="unit_3/mp_the_really_rubbish_password_program.html"><strong aria-hidden="true">3.2.</strong> MP The Really Rubbish Password Program</a></li><li class="chapter-item "><a href="unit_3/nested_if_statements.html"><strong aria-hidden="true">3.3.</strong> Nested if Statements</a></li><li class="chapter-item "><a href="unit_3/elif_statement_.html"><strong aria-hidden="true">3.4.</strong> Elif Statement </a></li><li class="chapter-item "><a href="unit_3/the_mood_face_program.html"><strong aria-hidden="true">3.5.</strong> The Mood Face Program</a></li><li class="chapter-item "><a href="unit_3/booleans.html"><strong aria-hidden="true">3.6.</strong> Booleans</a></li></ol></li><li class="chapter-item "><a href="unit_4/unit_4.html"><strong aria-hidden="true">4.</strong> Unit 4 - Iteration (Loops)</a><a class="toggle"><div>❱</div></a></li><li><ol class="section"><li class="chapter-item "><a href="unit_4/while_loops.html"><strong aria-hidden="true">4.1.</strong> While Loops</a></li><li class="chapter-item "><a href="unit_4/the_number_guessing_game.html"><strong aria-hidden="true">4.2.</strong> The Number Guessing Game</a></li><li class="chapter-item "><a href="unit_4/the_less_rubbish_password_program.html"><strong aria-hidden="true">4.3.</strong> The Less Rubbish Password Program</a></li><li class="chapter-item "><a href="unit_4/ranges_and_lists.html"><strong aria-hidden="true">4.4.</strong> Ranges and Lists</a></li><li class="chapter-item "><a href="unit_4/for_loops.html"><strong aria-hidden="true">4.5.</strong> For Loops</a></li><li class="chapter-item "><a href="unit_4/break_and_continue.html"><strong aria-hidden="true">4.6.</strong> Break and Continue</a></li><li class="chapter-item "><a href="unit_4/the_sum_numbers_program.html"><strong aria-hidden="true">4.7.</strong> The Sum Numbers Program</a></li><li class="chapter-item "><a href="unit_4/the_check_valid_input_program.html"><strong aria-hidden="true">4.8.</strong> The Check Valid Input Program</a></li></ol></li><li class="chapter-item "><a href="unit_5/unit_5.html"><strong aria-hidden="true">5.</strong> Unit 5 - Functions</a><a class="toggle"><div>❱</div></a></li><li><ol class="section"><li class="chapter-item "><a href="unit_5/passing_unit_tests.html"><strong aria-hidden="true">5.1.</strong> Passing Unit Tests</a></li><li class="chapter-item "><a href="unit_5/functions.html"><strong aria-hidden="true">5.2.</strong> Functions</a></li><li class="chapter-item "><a href="unit_5/more_about_functions.html"><strong aria-hidden="true">5.3.</strong> More About Functions</a></li><li class="chapter-item "><a href="unit_5/the_maximum_of_a_list_program.html"><strong aria-hidden="true">5.4.</strong> The Maximum of a List Program</a></li><li class="chapter-item "><a href="unit_5/scope.html"><strong aria-hidden="true">5.5.</strong> Scope</a></li><li class="chapter-item "><a href="unit_5/keyword_arguments_and_default_values.html"><strong aria-hidden="true">5.6.</strong> Keyword Arguments and Default Values</a></li><li class="chapter-item "><a href="unit_5/specification_and_docstrings.html"><strong aria-hidden="true">5.7.</strong> Specification and Docstrings</a></li><li class="chapter-item "><a href="unit_5/the_receive_and_return_program.html"><strong aria-hidden="true">5.8.</strong> The Receive and Return Program</a></li><li class="chapter-item "><a href="unit_5/passing_by_assignment.html"><strong aria-hidden="true">5.9.</strong> Passing by Assignment</a></li></ol></li><li class="chapter-item "><a href="unit_6/unit_6.html"><strong aria-hidden="true">6.</strong> Unit 6 - Lists, Tuples, Sets, and Dictionaries</a><a class="toggle"><div>❱</div></a></li><li><ol class="section"><li class="chapter-item "><a href="unit_6/lists.html"><strong aria-hidden="true">6.1.</strong> Lists</a></li><li class="chapter-item "><a href="unit_6/the_high_scores_program.html"><strong aria-hidden="true">6.2.</strong> The High Scores Program</a></li><li class="chapter-item "><a href="unit_6/more_on_lists.html"><strong aria-hidden="true">6.3.</strong> More on Lists</a></li><li class="chapter-item "><a href="unit_6/tuples.html"><strong aria-hidden="true">6.4.</strong> Tuples</a></li><li class="chapter-item "><a href="unit_6/the_high_scores_2.0_program.html"><strong aria-hidden="true">6.5.</strong> The High Scores 2 Program</a></li><li class="chapter-item "><a href="unit_6/sets.html"><strong aria-hidden="true">6.6.</strong> Sets</a></li><li class="chapter-item "><a href="unit_6/dictionaries.html"><strong aria-hidden="true">6.7.</strong> Dictionaries</a></li><li class="chapter-item "><a href="unit_6/the_geek_translator_program.html"><strong aria-hidden="true">6.8.</strong> The Geek Translator Program</a></li><li class="chapter-item "><a href="unit_6/the_frequency_count_program.html"><strong aria-hidden="true">6.9.</strong> The Frequency Count Program</a></li><li class="chapter-item "><a href="unit_6/list_and_dictionary_comprehension.html"><strong aria-hidden="true">6.10.</strong> List and Dictionary Comprehension</a></li></ol></li><li class="chapter-item "><a href="unit_7/unit_7.html"><strong aria-hidden="true">7.</strong> Unit 7 - Modules and Files</a><a class="toggle"><div>❱</div></a></li><li><ol class="section"><li class="chapter-item "><a href="unit_7/module_basics.html"><strong aria-hidden="true">7.1.</strong> Module Basics</a></li><li class="chapter-item "><a href="unit_7/creating_a_module.html"><strong aria-hidden="true">7.2.</strong> Creating a Module</a></li><li class="chapter-item "><a href="unit_7/the_calculator_program.html"><strong aria-hidden="true">7.3.</strong> The Calculator Program</a></li><li class="chapter-item "><a href="unit_7/reading_files.html"><strong aria-hidden="true">7.4.</strong> Reading Files</a></li><li class="chapter-item "><a href="unit_7/writing_to_files.html"><strong aria-hidden="true">7.5.</strong> Writing to Files</a></li><li class="chapter-item "><a href="unit_7/serialisation_with_json.html"><strong aria-hidden="true">7.6.</strong> Serialisation with JSON</a></li></ol></li><li class="chapter-item "><a href="unit_8/unit_8.html"><strong aria-hidden="true">8.</strong> Unit 8 - Decomposition, Abstraction, Recursion and Lambda (Advanced)</a><a class="toggle"><div>❱</div></a></li><li><ol class="section"><li class="chapter-item "><a href="unit_8/decomposition_and_abstraction.html"><strong aria-hidden="true">8.1.</strong> Decomposition and Abstraction</a></li><li class="chapter-item "><a href="unit_8/the_frequency_count_program_2.0.html"><strong aria-hidden="true">8.2.</strong> The Frequency Count Program 2.0</a></li><li class="chapter-item "><a href="unit_8/args_and_kwargs.html"><strong aria-hidden="true">8.3.</strong> args and kwargs</a></li><li class="chapter-item "><a href="unit_8/lambda_functions,_map_and_filter.html"><strong aria-hidden="true">8.4.</strong> Lambda Functions, Map and Filter</a></li><li class="chapter-item "><a href="unit_8/recursion_101.html"><strong aria-hidden="true">8.5.</strong> Recursion 101</a></li><li class="chapter-item "><a href="unit_8/memoization_advanced.html"><strong aria-hidden="true">8.6.</strong> Memoization (Advanced)</a></li><li class="chapter-item "><a href="unit_8/closures_and_decorators.html"><strong aria-hidden="true">8.7.</strong> Closures and Decorators (Advanced)</a></li></ol></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString();
        if (current_page.endsWith("/")) {
            current_page += "index.html";
        }
        var links = Array.prototype.slice.call(this.querySelectorAll("a"));
        var l = links.length;
        for (var i = 0; i < l; ++i) {
            var link = links[i];
            var href = link.getAttribute("href");
            if (href && !href.startsWith("#") && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The "index" page is supposed to alias the first chapter in the book.
            if (link.href === current_page || (i === 0 && path_to_root === "" && current_page.endsWith("/index.html"))) {
                link.classList.add("active");
                var parent = link.parentElement;
                if (parent && parent.classList.contains("chapter-item")) {
                    parent.classList.add("expanded");
                }
                while (parent) {
                    if (parent.tagName === "LI" && parent.previousElementSibling) {
                        if (parent.previousElementSibling.classList.contains("chapter-item")) {
                            parent.previousElementSibling.classList.add("expanded");
                        }
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                sessionStorage.setItem('sidebar-scroll', this.scrollTop);
            }
        }, { passive: true });
        var sidebarScrollTop = sessionStorage.getItem('sidebar-scroll');
        sessionStorage.removeItem('sidebar-scroll');
        if (sidebarScrollTop) {
            // preserve sidebar scroll position when navigating via links within sidebar
            this.scrollTop = sidebarScrollTop;
        } else {
            // scroll sidebar to current active section when navigating via "next/previous chapter" buttons
            var activeSection = document.querySelector('#sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        var sidebarAnchorToggles = document.querySelectorAll('#sidebar a.toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(function (el) {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define("mdbook-sidebar-scrollbox", MDBookSidebarScrollbox);

# Comments

In programming, it is important to provide comments in your code to explain what you're doing. This is helpful for both yourself and others who might read your code later.

Python ignores comments when it runs your code. You can write a single comment or use the same syntax on several consecutive lines.

## 1. Single Line Comments

Outside a string, `#` (the hash symbol) starts a comment that continues to the end of the line. You can put a comment on its own line or after some code. A `#` inside a string is part of the text. For example:

```python
# This is a comment on its own line.
print("Press # to continue")  # This comment follows some code.
```

Notice that comments are usually shown in a different color in your code editor.

## 2. Multiple Single-Line Comments

Python doesn't have a specific syntax for multiline comments. Instead, to comment out multiple lines, you need to place a `#` at the start of each line. For example:

```python
# This is a single-line comment.
# This is also a single-line comment.
print("I am learning about comments")
```

If you highlight multiple lines of code and press `Ctrl + /` (or `Cmd + /` on macOS), the editor will automatically add a `#` at the start of each line, turning them into comments.

Triple quotes (`'''` or `"""`) create a string that can span several lines. A string used as the first statement in a module, function, class, or method is a **docstring**. It documents that part of the program. Use `#` for regular comments.

## 3. A Note on Using Comments

There is some debate about how often to comment, and different programmers have different styles. Here's some basic advice:

### 3.1 Comment When It’s Useful

For example, this comment is not useful:

```python
# This line prints out Hello World!
print("Hello World!")
```

Everyone can see what the code does, so this comment doesn’t add value. Only comment when it's not obvious what a piece of code does.

### 3.2 Be Professional

Your comments reflect on you, especially if others are reading your code. Avoid unprofessional comments, like:

```python
# This code sucks!
print("Hello World!")
```

or:

```python
# Workaround for Tyrion being a traitor and going off with that dragon lady!
print("Hello World!")
```

### 3.3 Keep Comments Brief and Clear

Keep your comments brief and explain details the code cannot show. For example, a comment can explain why a greeting is fixed:

```python
# Keep the greeting fixed so students can compare their output with the example.
print("Hello World!")
```

If an explanation needs more room, split it across several comment lines.

***

# === TASK ===

Copy the following code into a new Python file. 

```python
# This is a single line comment in Python

print("Replace this line with TASK 1")

print("Hello")
print("World")
print("with Comments")
```

1. Modify the code so that the first print statement outputs: `Single line comments start with #`.
2. Highlight lines 5-7 and press `Ctrl + /` (or `Cmd + /` on macOS) to comment out those lines.

Your final output in the terminal should look like this:

```
Single line comments start with #
```


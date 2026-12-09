# Simple I/O (Input/Output)

For most of this course, we will work with the **terminal**. For your programs to be of more use, we need to have a way for the user to interact with them.

## 1. User Input

You can ask the user for input via the terminal using the ``input()`` function.

For example,

```python
input("Please enter something:\n")
```

prints `Please enter something:`. The `\n` escape character moves the cursor to the next line, where the user types their response.

The user can then enter something. Try this in a Python file.

## 2. Storing User Input

The above code does not store the input that the user enters. To do this you need to assign it to a **variable**. Update the Python file as follows:

```python
input_string = input("Please enter something:\n")
print(f"You entered - {input_string}")
```

Now the input is stored in the **variable** ``input_string`` and we can use it in our program. 

You can think of ``input_string`` as a box that stores the input from the user. We can then get the contents of the box at different points of our program.

The line,

```python
print(f"You entered - {input_string}")
```

uses a Python **f-string**. Inside the curly braces `{}`, we write an expression. Python evaluates it and inserts the result into the string. Here, the expression is the variable name `input_string`, so Python inserts the text the user entered.

We will discuss **variables** and **f-strings** a lot more in the next unit.

## 3. Casting the Input

The `input()` function returns a `str`. If the text represents an integer, we can convert it to an `int` using `int()`.

```python
input_string = input("Please enter an integer:\n")
x = int(input_string)
print(f"{x} + 5 = {x + 5}")
```

The code asks for an integer, converts the input text to an `int`, and then prints the result of adding `5` to it.

The f-string inserts the value of `x` at `{x}` and the result of the addition at `{x + 5}`.

Try entering `3.5` or `hello`. In both cases, `int()` raises a `ValueError` because the input text does not represent an integer.

NOTE: We could have done the casting in one line.

```python
x = int(input("Please enter an integer:\n"))
print(f"{x} + 5 = {x + 5}")
```

***

# === TASK ===
Create a new Python file.

Create a simple program that asks the user for an integer and then prints out 10 times that integer.

If the user enters ``3`` the program should work as follows:
```
Please enter an integer:
3
3x10 = 30
```

If the user enters ``10`` the program should work as follows:
```
Please enter an integer:
10
10x10 = 100
```

Use the same multiplication for every integer the user enters. The two examples above show what the output should look like for `3` and `10`.

HINT: You will need to cast the input to an ``int``.


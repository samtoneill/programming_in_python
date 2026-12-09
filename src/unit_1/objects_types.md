# Objects, Types, Operators, and Expressions

To do anything useful in our programs, Python will need to represent data such as numbers, words and booleans. We will learn more about these in Units 2 and 3.

For now we will introduce the most common 4 built-in data types.
## 1. Objects and Types

In Python, everything you work with is an **object**. An object can be a number, a word, or any other type of data. Each object has a specific **type**, which tells Python what kind of data it is and what operations can be done with it.

Python has several built-in **data types**, which it uses to represent data internally. We'll start by looking at four common ones:

| Data Type | Description |
| --- | --- |
| ```int``` | An integer. This is a whole number, it can be positive, negative or zero. e.g. ``5``|
| ```float``` | A floating-point number, such as `3.14`. Some decimal values are stored approximately. |
| ```str``` | Text.  It consists of individual characters. Strings are enclosed in single quotation marks `'` or double quotation marks `"`. e.g. ``"Hello World"``|
| ```bool```   | The values `True` or `False`. Used to make decisions, more in Unit 3|


A very useful function in python that we can use is ```type()```. The `type()` function is a useful tool to check what type of data you're working with. Understanding the type of an object helps you know what operations can be performed on it and how Python will handle it in your program.

```python
x = type(10)
print(x)
```

The assignment gives the result of `type(10)` the name `x`. We can then use that name to print the result.

You could do this in one line like so. 

```python
print(type(10))
```

We will stick to using ``x`` as it is more readable.

If you run either of these you will see the output:

```
<class 'int'>
```
This is python telling you that ```10``` is an **object** of **type** ```int```. For now, read class as **type**.

Try it for these other **objects**.

```python
x = 10.3
print(x)
print(type(x))
```

```python
x = "This is a string"
print(x)
print(type(x))
```

```python
x = True
print(x)
print(type(x))
```

Each example prints the value first and then its type. The last example prints `True` followed by `<class 'bool'>`.

## 2. Operators and Expressions

We can combine **objects** with **operators** to form **expressions**. When evaluated, these **expressions** produce a value.

For example, we can combine the **objects** ```10``` and ```5``` with the ```+``` **operator**,

```python
x = 10 + 5              # assign the result, 15, to x
print(x)                # prints out 15
print(type(x))          # prints out <class 'int'>
```
to get the result `15` of type `int`.

All built-in **data types** have **operators** that we can use to form **expressions**. 

For example, we can test if two **expressions** are equal with the ```==``` comparison **operator**.

```python
x = 10 + 5 == 3 * 5     # assign the result of comparing 10 + 5 and 3 * 5. 
print(x)                # prints out True
print(type(x))          # prints out <class 'bool'>
```

The comparison evaluates to `True`, a value of type `bool`.

We will cover operators for numbers and strings in Unit 2 and Boolean operators in Unit 3.

## 3. Help Function

The `help()` function shows information about an object. To try it, type `python` (or `python3`, depending on your installation) into the terminal to start the [Python interactive shell](https://docs.python.org/3/tutorial/interpreter.html#interactive-mode).

When you see the `>>>` prompt, type this line and press Enter:

```python
help(str)
```

If the help viewer pauses for you to scroll, follow its on-screen instructions to close it. Back at the `>>>` prompt, enter `quit()` to return to the terminal.

***

# === TASK ===
Create a new Python file. 

Edit the file to output the type of the following expressions. You will need to use the ``print()`` and the ```type()``` function.

Make sure you have read all of the above before attempting this (especially the end of Section 1).
```python
12 + 5
```
```python
5 + 3.0
```
```python
12 / 5
```
```python
12 + 5 == 5 * 3.0
```

The output of your program should be:

```
<class 'int'>
<class 'float'>
<class 'float'>
<class 'bool'>
```

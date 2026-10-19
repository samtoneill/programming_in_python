# Type Hinting

You may come across Python code that includes **type hints**. Type hints allow us to show what type of value a variable, parameter, or return value is expected to have.

For example, here is our familiar ``add()`` function without type hints:

```python
def add(x, y):
    return x + y
```

We could write the same function with type hints:

```python
def add(x: int, y: int) -> int:
    return x + y
```

The ``: int`` after each parameter tells us that ``x`` and ``y`` are expected to be integers. The ``-> int`` tells us that the function is expected to return an integer.

**In this book we do not use type hints.** I want you to concentrate on learning the fundamentals of programming without adding extra syntax. However, you should be aware of type hints because you will see them in other people's Python code and may be asked to use them in the future.

## 1. Type Hints Do Not Enforce Types

It is important to understand that Python does not normally enforce type hints when it runs your program.

Consider the following function:

```python
def print_hello(name: str) -> None:
    print(f"Hello {name}")
```

The ``name: str`` tells the reader that ``name`` should be a string. The ``-> None`` tells the reader that the function does not return a value.

However, Python will not automatically stop us from calling the function with an integer:

```python
print_hello(5)
```

This will print:

```
Hello 5
```

Type hints are hints, not instructions that Python must enforce. Their main purpose is to make code easier to understand. Code editors and additional tools can also use them to warn us about possible mistakes before we run our program.

## 2. Some Common Type Hints

The following examples show type hints for types you have already met:

```python
def double(number: int) -> int:
    return number * 2

def calculate_price(price: float) -> float:
    return price * 1.2

def is_even(number: int) -> bool:
    return number % 2 == 0

def print_message(message: str) -> None:
    print(message)
```

We can also show that a function expects a list of a particular type:

```python
def total(numbers: list[int]) -> int:
    result = 0
    for number in numbers:
        result += number
    return result
```

Here ``list[int]`` means a list containing integers. The function is expected to return an integer.

## 3. Type Hints and Docstrings

Type hints do not replace a good docstring. A type hint describes the expected types, while a docstring explains what the function does.

```python
def calculate_price(price: float, discount: float = 0) -> float:
    """
    Returns the price after applying a percentage discount.
    """
    return price * (1 - discount / 100)
```

The type hints tell us that ``price`` and ``discount`` should be floats and that the function returns a float. The docstring tells us the purpose of the function and what the discount represents.

## 4. Good Practice

If you use type hints in your own programs, I suggest that you follow these guidelines:

* Make sure your type hints match what the function actually expects and returns.
* Use type hints consistently. Do not add them to one function and ignore every other similar function.
* Keep them simple and readable. A complicated type hint can make beginner code harder to understand.
* Remember that type hints do not replace testing or checking user input.
* Continue to use docstrings to explain what a function does when an explanation is needed.
* Do not add type hints just for the sake of it. They should make the code clearer.

For this book, continue to write functions without type hints unless an exercise specifically asks you to use them. The important thing at this stage is that you recognise the syntax and understand its purpose when you see it elsewhere.

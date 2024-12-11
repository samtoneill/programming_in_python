# Lambda Functions, Map and Filter

## 1. Lambda Functions

Sometimes it is useful to generate a small function on the fly. Lamda functions let us do this. We can also bind them to a variable.

Consider the following code.

```python
def increment(x):
  return x+1
  
print(increment(5)) # prints 6
```

We can also write this as a lambda function. 

```python
increment = lambda x: x+1
print(increment(5)) # prints 6
```

Notice how we have one ``x`` after the ``lambda``, this is the function parameter. We then have the ``return`` value which is ``x + 1``.

We can also do this for functions with multiple parameters.

```python
def sum(x,y):
  return x+y

print(sum(5,9)) # prints 14
```

Can be written as a lambda function as follows.

```python
sum = lambda x,y: x+y
print(sum(5,9)) # prints 14
```

One more simple example. Our ``is_even()`` function:

```python
def is_even(x):
  return x % 2 == 0

print(is_even(4)) # prints True
print(is_even(5)) # prints False
```

This can be also be written as a lambda function.

```python
is_even = lambda x: x % 2 == 0
print(is_even(4)) # prints True
print(is_even(5)) # prints False
```

## 2. Map

``map()`` is an extremely useful function for working on lists.

It takes two arguments, a function and an iterable (normally a list).

### Syntax
```map(function, iterable)```

### Parameter Values
| Parameter	| Description |
| --- | --- |
| function |	Required. The function to execute for each item |
| iterable |	Required. A sequence, collection or an iterator object. You can send as many iterables as you like, just make sure the function has one parameter for each iterable. |

```python
def is_even(x):
  return x % 2 == 0

even_nums = map(is_even, [1,2,3,6,26,73,25,99])
# note that map returns a map object and to print we need to cast to a list.
print(list(even_nums)) # prints [False, True, False, True, True, False, False, False]
```

It essentially applies the function to each item in the list and then returns a new mapped object of the results. To see the contents of this turn it into a ``list``.

Now we could have done this with a lambda function!

```python
even_nums = map(lambda x: x % 2 == 0, [1,2,3,6,26,73,25,99])
# note that map returns a map object and to print we need to cast to a list.
print(list(even_nums)) # prints [False, True, False, True, True, False, False, False]
```

Wow, so we just tested a list of numbers to see if they are even using a function that we created on the fly! Phew!

If this seems abit out there (esoteric) it is because it is more advanced and creeping towards the weird and worderful world of functional programming.

If you never use these techniques it really doesn't matter, you don't have to and you will still be a good programmer

Here is another example of using ``map()`` on two lists.

```python
def add_item(x, y):
    return x + y

list1 = [1, 2, 3]
list2 = [4, 5, 6]

result = list(map(add_item, list1, list2))
print(result)  # Output: [5, 7, 9]
```

Here we added each item of the ``list1`` and ``list2`` to get a new list of the added items.

## Filter

``filter()`` is another extremely useful function for working on lists.

It takes two arguments, a function (must return a bool) and a list.

### Syntax
```filter(function, iterables)```

### Parameter Values
| Parameter	| Description |
| --- | --- |
| function |	Required. The function to execute for each item. Returns a bool |
| iterable |	Required. A sequence, collection, or iterator to filter. |

The ``filter()`` function returns a filter object. To see the results, you need to convert it to a list or another iterable type.

### Filtering Even Numbers

Here, we filter even numbers from a list using both a named function and a lambda function:

```python
def is_even(x):
  return x % 2 == 0

even_nums = filter(is_even, [1,2,3,6,26,73,25,99])
# note that filter returns a filter object and to print we need to cast to a list.
print(list(even_nums)) # prints [2,6,26]
```

Again we could have done this with a lambda function!

```python
even_nums = filter(lambda x: x % 2 == 0, [1,2,3,6,26,73,25,99])
# note that map returns a filter object and to print we need to cast to a list.
print(list(even_nums)) # prints [2,6,26]
```

Again, really neat and pretty funky.

### Filtering Based on Multiple Lists

You can filter items using multiple lists by combining them with ``zip()```:
```python 
list1 = [3, 6, 1, 8, 5]
list2 = [2, 5, 4, 7, 2]

# Keep items from list1 if they are greater than the corresponding items in list2
result = filter(lambda pair: pair[0] > pair[1], zip(list1, list2))
print([x[0] for x in result])  # Output: [6, 8, 5]
```

### Filtering and Mapping Strings

As a final example we will take a list of string, filter out those less than 5 and then convert them to upper case. Try copying these into **main.py** to see the output.

```python
str_one = "We've known each other for so long Your heart's been aching, but you're too shy to say it (say it) Inside, we both know what's been going on (going on) We know the game and we're gonna play it"

# first we remove the brackets.
str_one = str_one.replace("(", "")
str_one = str_one.replace(")", "")

# next create a list of words by splitting on " " (space)
string_list = str_one.split(" ")

# filter the strings. Keep those less that 5
filtered_list = filter(lambda s: len(s) < 5, string_list)

# map the upper function over the list of filtered words
upper_filtered_list = map(lambda s: s.upper(), filtered_list)

# prints the final result, need to convert to a list
print(list(upper_filtered_list))
```

and in one line...

```python
string_list = "We've known each other for so long Your heart's been aching, but you're too shy to say it (say it) Inside, we both know what's been going on (going on) We know the game and we're gonna play it"

upper_filtered_list = map(lambda s: s.upper(), filter(lambda s: len(s) < 5, string_list.replace("(", "").replace(")", "").split(" "))) # note this is a single line

print(list(upper_filtered_list))
```
Now although that it quite impressive, it lacks readability. If you saw this for the first time, you would have to spend time working out what it does.

We won't do any more on this, but it is important to have seen them as they will appear when you see Python code.

I wasn't taught them and for years I'd either just copy and paste or ignore them. Really you should know what a bit of code does.

***
# === TASK ===
For a list of strings, filter out the strings that are odd in length and then reverse each of these strings and return the resulting list.
 
You can reverse a string using:

```python
str_one = "test"
print(str_one[::-1])
```

A function has been created for you that takes a string and returns a reversed string.

You should update the ``task_answer()`` function so that it returns the correct list.

Copy and paste the following into  a new Python file to get started.

```python
def reverse_string(str_to_reverse):
  return str_to_reverse[::-1]

def task_answer(string_list):
  """ you should filter out odd length strings and reverse these here.
  
  return the result as a list """
  pass

if __name__ == "__main__":
  str_list = ["this", "IS", "a", "list", "of", "a", "few", "strings"]
  result = task_answer(str_list)
  print(result) # should print ['a', 'a', 'wef', 'sgnirts']
```
***
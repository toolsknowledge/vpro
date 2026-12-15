# variables are used to store the data
# String, Integer, Float, Boolean,List, tuple, dictionary, Set, None
# String - collection of "characters" called as "String"
# "" (double quotes), ''(single quotes) and """ """ (triple quotes)
#  """ """ (triple quotes) used to represent the paragraphs

# Example - 1
# msg = "VPro"
# print(msg)

# Example - 2
# sub = "FDE"
# msg = f"Welcome to {sub}"
# print(msg)


# Example-3
# sub = "Agentic AI"
# version = 1.0
# msg = f"{sub} current version is {version}"
# print(msg)


# Example-4
# x = 200
# y = 100
# statement = "num1 value is {} and num2 value is {}".format(x,y)
# print(statement)


# Example-5
# frontend = "ReactJS"
# backend = "FastAPI"
# database = "Postgress"
# AI = "agentic ai"
# cloud = "Multi Cloud"
# fde = f"""
#     Frontend : {frontend}
#     Backend : {backend}
#     database : {database}
#     AI : {AI}
#     cloud : {cloud}
# """
# print(fde)


# Example - 6
# str = "Hello"
# print(str[0])
# print(str[-5])
# print(str[4])
# print(str[-4])
# print(str[::2]) # skip 1 character
# print(str[::3]) # skip 2 character
# print(str[::-1])
# print(str[::-2])
# print(str[::-3])

# Example-7
# str = "Welcome"
# print(str[0:3])
# print(str[0:4])
# print(str[:2])
# print(str[3:])
# print(str[:1+1])
# print(str[1:4])
# print(str[-2:])
# print(str[-4:])
# print(str[-7:-5])


# Example - 8
# Strings are immutable
# we can't modify
# str = "Hello"
# str[0] = "h"


# Example - 9
# str = "Hello"
# res = "h" + str[1:]
# print(res)


# Integer
# whole number called as Integer
# Example - 10
# num1 = 200
# num2 = 100
# add = num1 + num2
# print(f"Addition : {add}")
# Sub
# Mul
# Div
# Square of a num1
# Cube of a num2

# Example - 11
# num1 = 2
# res = num1 ** 3
# print(f"{num1} power 3 : {res}")

# float
# fractional numbers called as float
# Example-12
# x = 0.1
# y = 0.2
# z = x + y
# print(z)        # 0.30000000000000004


# bool
# True & False (True - T should be Capital) (False - F Should be Capital)
# bool is the child datatype of int datatype
# True - 1 & False - 0
# Example - 13
# flag = True
# flag1 = False 
# res = "Agentic AI" if flag else "FDE"
# print(res)

# res1 = "Agentic AI" if flag1 else "FDE"
# print(res1)


# Example - 14
# print(1 + True)
# print(True + True)
# print(True + 1 + False + True)
# print(True / False)     # Err: ZeroDivisionError: division by zero
# print(False / True)


# Example - 15
# type() is the predefined function, used to know the datatype
# print(  type("Hello") )     # <class 'str'>
# print( type(100) )          # <class 'int'>
# print( type(100.12345) )    # <class 'float'>
# print( type(True) )         # <class 'bool'>
# print( isinstance(1,int) )  # True
# print( isinstance(True,int) )   # True


# Example - 16
# sep is the tokentizer, used to include separator between variables
# sub1 = "gen ai"
# sub2 = "agentic ai"
# print(sub1, sub2,sep=" ⇒ ")


# Example - 17
# end is the tokenizer, used to display result in single line with multiple print statements
# x = 200
# y = 100
# print(x,end=" ")
# print(y)


# Example - 18
# large number among two numbers
# num1 = 200
# num2 = 100
# res = num1 if num1>num2 else num2
# print(res)


# Example - 19
# large number among three numbers
# num1 = 100
# num2 = 200
# num3 = 300

# res = num1 if (num1>num2) and (num1>num3) else num2 if (num2>num3) else num3
# print(res)


# Example-20
# num = 12.34567
# print(f"{num:.2f}")
# print(type(f"{num:.1f}"))       # <class 'str'>

# print(format(num,".2f"))
# print(type(format(num,".1f")))


str = "python"
print( str[1:5:2] )        # yh
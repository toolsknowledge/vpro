# Example-1 (if)
# age = 20
# if age >= 18:
#     print("Eligible for Vote !!!")


# Example-2 (if-else)
# age = 16
# if age >= 18:
#     print("Eligible for Vote !!!")
# else:
#     print("Not Eligible !!!")


# Example-3 (if - elif - else)
# marks = 75
# if marks >= 90:
#     print("A Grade !!!")
# elif marks >= 75:
#     print("B Grade !!!")
# elif marks >= 60:
#     print("C Grade !!!")
# else:
#     print("D Grade !!!")


# Example-4
# x = 10
# if x > 5:
#     print("A")

# if x > 8:
#     print("B")

# if x > 15:
#     print("C")


# Example - 5
# True AND True -- True
# True AND False -- False
# False AND True -- False
# False AND False -- False

# True OR True -- True
# True OR False -- True
# False OR True -- True
# False OR False -- False

# age = 25
# salary = 25000
# if age >= 18 and salary >= 30000:
#     print("Eligible for loan !!!")
# else:
#     print("Not Eligible for Loan !!!")


# Example - 6
# age = 25
# is_citizen = True
# if age >= 18 and is_citizen:
#     print("Eligible for vote !!!")


# Example-7
# age = 25
# salary = 20000
# exp = 5

# if age >= 18 and (salary >= 30000 or exp >= 3):
#     print("Eligible for Loan !!!")
# else:
#     print("Not Eligible for Loan !!!")



# Example - 8
# logged_in = False
# if not logged_in:
#     print("Login !!!")
# else:
#     print("Logout !!!")



# Example - 9
# age = 16
# has_id = False
# if age >= 17:
#     if not has_id:
#         print("Entry Allowed !!!")
#     else:
#         print("Entry Restricted !!!")
# else:
#     print("Age Not Matched !!!")

# Example - 10
# False, None, 0, 0.0, "", [], (), {}, set() -- Falsy
# username = ""
# if username:
#     print("Login Success")
# else:
#     print("Login Fail")

# Example - 11
# items = []
# if items:
#     print("Not Empty !!!")
# else:
#     print("Empty !!!")


# Example - 12
# x = 0
# if x:
#     print("Hello")
# else:
#     print("Welcome")



# Example - 13
# x = "0"
# if x:
#     print("Hello")
# else:
#     print("Welcome")


# Example - 14
# result = None
# if result:
#     print("Not Empty !!!")
# else:
#     print("Empty !!!")


# Example - 15
# result = None
# if result is None:
#     print("Empty !!!")


# Example - 16
# lang = ["Java","ML","Python"]
# if "Python1" in lang:
#     print("Found !!!")
# else:
#     print("Not Found !!!")


# Example - 17
# str = "MachineLearning"
# if "Machine" in str:
#     print("Matched !!!")

# Example - 18
# 5 < x < 20 
# x = 10
# if 5 < x and x < 20:          # x > 5 and x < 20  
#     print("Hello")                # 5 < x and x < 20
# else:
#     print("Bye !!!")


# Example - 19
# age = 20
# res = "Major" if age >= 18 else "Minor"
# print(res)


# Example - 20
# num1 = 100
# num2 = 200
# num3 = 300
# find the large number

# Example - 21
x = 10
if x / 0 or x > 5:
    print("Hello")
else:
    print("Welcome")
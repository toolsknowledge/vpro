# set predefined datatype
# {} / set() constructor
# never allows the "duplicates"
# set allows "hetrogeneous" elements
# mutable
# unordered

# Example-1
# s1 = {}
# print(type(s1))         # <class 'dict'>

# s2 = set()
# print(type(s2))         # <class 'set'>


# Example-2
# s1 = {10,20,10,20,30,40,50}
# print(s1)
# s2 = {"VPro","vpro","VPro"}
# print(s2)
# s3 = {1,1.0,True}
# print(s3)
# list1 = [10,20,10,30,40]
# s4 = set(list1)
# print(s4)
# tuple1 = (10,20,10,30,20)
# s5 = set(tuple1)
# print(s5)


# Example-3
# add() - add single elememnt
# update() - add set,list and tuple to the set
# s1 = {10,20,30}
# s1.add(40)
# print(s1)

# s2 = {50,60}
# s1.update(s2)
# print(s1)

# list1 = [70,80]
# s1.update(list1)
# print(s1)

# tuple1 = (90,100)
# s1.update(tuple1)
# print(s1)


# Example-4
# s1 = {10,20,30,40,50}
# s1.remove(10)
# print(s1)

# s1.remove(10)
# s1.discard(10)

# x = s1.pop()
# print(x)

# s1.clear()
# print(s1)

# del s1
# print(s1)


# Example - 5
# s1 = {10,20,30,40,50}
# print( 30 in s1 )
# print( 300 in s1 )
# print( 200 not in s1 )
# for element in s1:
#     if element == 20:
#         s1.remove(element)
#         s1.add(200)
# print(s1)


# Example - 6
# s1 = {1,2,3}
# s2 = {3,4,5}
# s3 = s1.union(s2)
# print(s3)           # {1, 2, 3, 4, 5}

# s4 = s1 | s2
# print(s4)           # {1, 2, 3, 4, 5}


# s3 = s1.intersection(s2)
# print(s3)               # {3}

# s4 = s1 & s2
# print(s4)


# s3 = s1.difference(s2)
# print(s3)

# s4 = s2.difference(s1)
# print(s4)

# s5 = s1 - s2
# print(s5)

# s6 = s2 - s1
# print(s6)

# s3 = s1.symmetric_difference(s2)
# print(s3)       # {1, 2, 4, 5}

# s3 = s1 ^ s2
# print(s3)

# Example - 6
# s1 = {1,2}
# s2 = {1,2,3,4}
# print(s1.issubset(s2))
# print(s2.issuperset(s1))

# s3 = {4,5,6}
# s4 = {7,8,9}
# print(s3.isdisjoint(s4))

# s5 = {1,2,3,4,5}
# print(len(s5))



# Example-7
# Set (Comprehension)
s1 = {1,2,3,4,5}
s2 = {num*num for num in s1}
print(s2)
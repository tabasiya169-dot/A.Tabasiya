'''Shopping List'''

items = ["Oil", "Milk", "Rice"]

print("Original Items:", items)

items.append("Sugar")
print("After Append:", items)

items.insert(1, "Bread")
print("After Insert:", items)

items.pop()
print("After Pop:", items)

items.sort()
print("After Sort:", items)



''' Student Details'''

student = ("Tabasiya", 104, "ECE")

print("Student Details:", student)
print("Name:", student[0])
print("Roll Number:", student[1])
print("Department:", student[2])
print("Slicing:", student[1:3])




'''Course Registration'''

courses = {"Python", "Java", "MongoDB", "Mern", "DotNet"}

print("Original Courses:", courses)

courses.add("React")
print("After Add:", courses)

courses.remove("Mern")
print("After Remove:", courses)



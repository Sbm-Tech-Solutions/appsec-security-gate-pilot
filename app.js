import sqlite3

def search_user(username):
    connection = sqlite3.connect(":memory:")
    connection.execute("CREATE TABLE users (username TEXT)")
    connection.execute("INSERT INTO users VALUES ('demo')")

    # Intentionally vulnerable: CWE-89
    query = "SELECT * FROM users WHERE username = '" + username + "'"
    result = connection.execute(query).fetchall()

    connection.close()
    return result

search_user("demo")

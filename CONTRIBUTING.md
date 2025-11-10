# Git Commit Guidelines

This project follows the [Udacity Git Commit Message Style Guide](http://udacity.github.io/git-styleguide/).

## Commit Message Format

```
type: Subject

Body

Footer
```

### Type

Must be one of the following:

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation only changes
- **style**: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)
- **refactor**: A code change that neither fixes a bug nor adds a feature
- **test**: Adding missing tests or correcting existing tests
- **chore**: Changes to the build process or auxiliary tools and libraries
- **perf**: A code change that improves performance
- **build**: Changes that affect the build system or external dependencies
- **ci**: Changes to CI configuration files and scripts
- **revert**: Reverts a previous commit

### Subject

- Use the imperative, present tense: "change" not "changed" nor "changes"
- Don't capitalize the first letter
- No period (.) at the end
- Limit to 50 characters

### Body (optional)

- Use to explain what and why vs. how
- Wrap at 72 characters

### Footer (optional)

- Reference issues: `Closes #123` or `Fixes #456`

## Examples

```
feat: add user authentication

Implement JWT-based authentication with refresh tokens.
Users can now sign in and maintain sessions.

Closes #42
```

```
fix: resolve navigation bug on mobile devices
```

```
docs: update installation instructions
```

## Enforcement

Commit messages are automatically validated using commitlint and husky. Invalid messages will be rejected.

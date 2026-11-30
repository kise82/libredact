NAME := Libredact
TARGET := ${NAME}.crx
KEY := ${NAME}.pem

all: ${TARGET}

${TARGET}: clean
	@chromium --pack-extension="./${NAME}"

.PHONY: clean
clean:
	@rm -f ${TARGET} ${KEY}
